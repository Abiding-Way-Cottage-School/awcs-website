'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { adminFormsMessages, formEditor } from '@/content/portal-forms';
import { fail, succeed, type ActionResult } from '@/lib/action-result';
import { requireAdmin } from '@/lib/dal';
import {
  assignForm as assignFormRows,
  createForm as insertForm,
  getWaitingAssignment,
  markAssignmentsNotified,
  removeAssignment as deleteAssignment,
  setFormActive,
  updateForm as saveForm,
} from '@/lib/dal/forms';
import { sendEmails } from '@/lib/email';
import { formAssignedEmail, formReminderEmail } from '@/lib/form-emails';
import {
  fieldErrors,
  formSchema,
  idSchema,
  optionalDueDateSchema,
  stripActionKeys,
} from '@/lib/validation';

/**
 * The directors' form actions. Each one checks the caller first, validates
 * the shape of what arrived, and only then touches the database. Ids arrive
 * bound from the page, never as trusted objects.
 */

function revalidateForm(formId: string) {
  revalidatePath('/admin/forms');
  revalidatePath(`/admin/forms/${formId}`);
  // The family's copy and their task list read the same rows.
  revalidatePath('/portal');
  revalidatePath('/portal/(app)/forms/[id]', 'page');
}

export async function createForm(
  _previous: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const admin = await requireAdmin();

  const parsed = formSchema.safeParse(stripActionKeys(formData));
  if (!parsed.success) {
    return fail(adminFormsMessages.invalid, fieldErrors(parsed.error));
  }

  const { id } = await insertForm({ ...parsed.data, createdBy: admin.id });

  revalidatePath('/admin/forms');
  redirect(`/admin/forms/${id}/`);
}

export async function updateForm(
  formId: string,
  _previous: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const admin = await requireAdmin();

  const id = idSchema.safeParse(formId);
  if (!id.success) return fail(adminFormsMessages.notFound);

  const parsed = formSchema.safeParse(stripActionKeys(formData));
  if (!parsed.success) {
    return fail(adminFormsMessages.invalid, fieldErrors(parsed.error));
  }

  const before = formData.get('version');
  const result = await saveForm(id.data, { ...parsed.data, updatedBy: admin.id });
  if (!result) return fail(adminFormsMessages.notFound);

  revalidateForm(id.data);

  const bumped = typeof before === 'string' && Number(before) !== result.version;
  return succeed(bumped ? formEditor.savedNewVersion(result.version) : formEditor.savedSame);
}

const assignSchema = z.object({
  all: z.boolean(),
  notify: z.boolean(),
  userIds: z.array(idSchema).max(500),
  dueAt: optionalDueDateSchema,
});

/** A calendar date becomes noon UTC, which reads as that date in Florida. */
function dueDate(iso: string | undefined): Date | null {
  return iso ? new Date(`${iso}T12:00:00Z`) : null;
}

export async function assignForm(
  formId: string,
  _previous: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const admin = await requireAdmin();

  const id = idSchema.safeParse(formId);
  if (!id.success) return fail(adminFormsMessages.notFound);

  const parsed = assignSchema.safeParse({
    all: formData.get('all') === 'on',
    notify: formData.get('notify') === 'on',
    userIds: formData.getAll('userIds').filter((v): v is string => typeof v === 'string'),
    dueAt: formData.get('dueAt'),
  });
  if (!parsed.success) {
    return fail(adminFormsMessages.invalid, fieldErrors(parsed.error));
  }

  const { all, notify, userIds, dueAt } = parsed.data;
  if (!all && userIds.length === 0) {
    return fail(adminFormsMessages.chooseFamilies, { userIds: [adminFormsMessages.chooseFamilies] });
  }

  const due = dueDate(dueAt);
  const result = await assignFormRows({
    formId: id.data,
    userIds: all ? 'all' : userIds,
    dueAt: due,
    assignedBy: admin.id,
  });
  if (!result) return fail(adminFormsMessages.notFound);

  // The form is sent whatever happens to the email: it is on each family's
  // home page from this moment. Only families who received a new copy just
  // now are written to, so sending again never emails anyone twice.
  if (!notify || result.recipients.length === 0) {
    revalidateForm(id.data);
    return succeed(adminFormsMessages.assigned(result.assigned));
  }

  const form = { id: id.data, title: result.title };
  const outcome = await sendEmails(
    result.recipients.map((r) => formAssignedEmail(form, r, due)),
  );

  const delivered = new Set(outcome.sent);
  await markAssignmentsNotified(
    result.recipients.filter((r) => delivered.has(r.email)).map((r) => r.assignmentId),
  );
  revalidateForm(id.data);

  if (!outcome.configured) return fail(adminFormsMessages.assignedEmailOff(result.assigned));
  if (outcome.failed.length > 0) {
    return fail(adminFormsMessages.assignedEmailFailed(result.assigned, outcome.failed));
  }
  return succeed(adminFormsMessages.assignedAndEmailed(result.assigned));
}

/**
 * Emails one family a reminder about a copy they have not signed. Refused
 * for a copy that can no longer be signed — already signed, superseded,
 * retired, or the account closed — so a reminder never points at nothing.
 */
export async function remindAssignment(
  formId: string,
  assignmentId: string,
  _previous: ActionResult | undefined,
  _formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();

  const ids = z.tuple([idSchema, idSchema]).safeParse([formId, assignmentId]);
  if (!ids.success) return fail(adminFormsMessages.notFound);

  const copy = await getWaitingAssignment(ids.data[1]);
  if (!copy || copy.formId !== ids.data[0]) return fail(adminFormsMessages.notFound);
  if (!copy.waiting || !copy.email) return fail(adminFormsMessages.remindNotWaiting);

  const outcome = await sendEmails([
    formReminderEmail(
      { id: copy.formId, title: copy.title },
      { email: copy.email, familyName: copy.familyName },
      copy.dueAt,
    ),
  ]);
  if (!outcome.configured) return fail(adminFormsMessages.remindOff);
  if (outcome.failed.length > 0) return fail(adminFormsMessages.remindFailed);

  await markAssignmentsNotified([copy.assignmentId]);
  revalidateForm(ids.data[0]);
  return succeed(adminFormsMessages.reminded);
}

export async function removeAssignment(
  formId: string,
  assignmentId: string,
  _previous: ActionResult | undefined,
  _formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();

  const ids = z.tuple([idSchema, idSchema]).safeParse([formId, assignmentId]);
  if (!ids.success) return fail(adminFormsMessages.notFound);

  const outcome = await deleteAssignment(ids.data[1]);
  if (outcome === 'signed') return fail(adminFormsMessages.removeSigned);

  revalidateForm(ids.data[0]);
  return succeed(adminFormsMessages.removed);
}

export async function retireForm(
  formId: string,
  _previous: ActionResult | undefined,
  _formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();

  const id = idSchema.safeParse(formId);
  if (!id.success) return fail(adminFormsMessages.notFound);

  const found = await setFormActive(id.data, false);
  if (!found) return fail(adminFormsMessages.notFound);

  revalidateForm(id.data);
  return succeed(adminFormsMessages.retired);
}

export async function restoreForm(
  formId: string,
  _previous: ActionResult | undefined,
  _formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();

  const id = idSchema.safeParse(formId);
  if (!id.success) return fail(adminFormsMessages.notFound);

  const found = await setFormActive(id.data, true);
  if (!found) return fail(adminFormsMessages.notFound);

  revalidateForm(id.data);
  return succeed(adminFormsMessages.restored);
}
