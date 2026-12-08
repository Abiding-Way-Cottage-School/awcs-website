'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { familyFormMessages, signatureStatementText } from '@/content/portal-forms';
import { fail, type ActionResult } from '@/lib/action-result';
import { clientIp, requireUser } from '@/lib/dal';
import { getSignedRecord, signAssignment } from '@/lib/dal/forms';
import { sendEmails } from '@/lib/email';
import { formSignedEmail } from '@/lib/form-emails';
import { renderSignedPdf, signedPdfFilename } from '@/lib/signed-pdf';
import { fieldErrors, idSchema, stripActionKeys } from '@/lib/validation';

const signSchema = z.object({
  signerName: z
    .string({ error: familyFormMessages.nameRequired })
    .trim()
    .min(2, { error: familyFormMessages.nameRequired })
    .max(120, { error: familyFormMessages.nameTooLong }),
  agree: z.literal('on', { error: familyFormMessages.agreeRequired }),
});

/**
 * Signs one of the family's own forms. The assignment id is bound from the
 * page; the data layer confirms it belongs to whoever is signed in and is
 * still unsigned, and records the text as it stood at this moment.
 *
 * The statement the signer confirmed is taken from the server's own copy,
 * never from the request: the browser only says that the box was ticked.
 * Once the signature is recorded the signer is emailed their copy. That is
 * a courtesy on top of a signature that already stands, so a failure to
 * send it is logged and does not undo anything; the copy stays available
 * from the portal.
 */
export async function signForm(
  assignmentId: string,
  _previous: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const user = await requireUser();

  const id = idSchema.safeParse(assignmentId);
  if (!id.success) return fail(familyFormMessages.notYours);

  const parsed = signSchema.safeParse(stripActionKeys(formData));
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    const first = errors.signerName?.[0] ?? errors.agree?.[0] ?? familyFormMessages.nameRequired;
    return fail(first, errors);
  }

  const h = await headers();
  const outcome = await signAssignment({
    assignmentId: id.data,
    userId: user.id,
    signerName: parsed.data.signerName,
    signerEmail: user.email,
    statement: signatureStatementText(),
    ip: await clientIp(),
    userAgent: h.get('user-agent'),
  });

  switch (outcome) {
    case 'missing':
      return fail(familyFormMessages.notYours);
    case 'already-signed':
      return fail(familyFormMessages.alreadySigned);
    case 'retired':
      return fail(familyFormMessages.retired);
    case 'superseded':
      return fail(familyFormMessages.superseded);
    case 'signed':
      break;
  }

  await emailSignedCopy(id.data, user);

  revalidatePath('/portal');
  revalidatePath('/portal/(app)/forms/[id]', 'page');
  revalidatePath('/admin/forms');
  redirect('/portal/?signed=1');
}

/** Sends the signer the PDF of what they just signed. Never throws. */
async function emailSignedCopy(
  assignmentId: string,
  user: { email: string; familyName: string | null },
): Promise<void> {
  try {
    const record = await getSignedRecord(assignmentId);
    if (!record) return;

    const pdf = await renderSignedPdf(record);
    await sendEmails([
      formSignedEmail({
        to: { email: user.email, familyName: user.familyName },
        title: record.title,
        signerName: record.signerName,
        signedAt: record.signedAt,
        pdf: { filename: signedPdfFilename(record), content: Buffer.from(pdf) },
      }),
    ]);
  } catch (error) {
    console.error('[forms] could not email the signed copy', error);
  }
}
