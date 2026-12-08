import 'server-only';

import { formEmails } from '@/content/portal-forms';
import { formatDateTime, formatDueDate } from '@/lib/format';

import { siteUrl, type EmailMessage } from './email';

/**
 * The three emails the Forms module sends, as messages for `sendEmails`.
 * The words are in content/portal-forms; this only puts them in order.
 */

export type FormRecipient = {
  email: string;
  familyName: string | null;
};

/**
 * Links carry the form's id, not the assignment's: the signing page resolves
 * a form id to the family's newest copy, so the link in an old email still
 * lands on the right version after the form has been edited.
 */
function formUrl(formId: string): string {
  return `${siteUrl()}/portal/forms/${encodeURIComponent(formId)}/`;
}

function invitation(
  kind: 'assigned' | 'reminder',
  form: { id: string; title: string },
  to: FormRecipient,
  dueAt: Date | null,
): EmailMessage {
  const copy = formEmails[kind];
  const first = dueAt
    ? `${copy.body(form.title)} ${copy.due(formatDueDate(dueAt))}`
    : copy.body(form.title);

  return {
    to: to.email,
    subject: copy.subject(form.title),
    paragraphs: [formEmails.greeting(to.familyName), first, copy.how, formEmails.questions],
    button: { label: copy.button, href: formUrl(form.id) },
    buttonAfter: 2,
    signOff: formEmails.signOff,
  };
}

/** "A form to sign", when a director sends a form and asks for the email. */
export function formAssignedEmail(
  form: { id: string; title: string },
  to: FormRecipient,
  dueAt: Date | null,
): EmailMessage {
  return invitation('assigned', form, to, dueAt);
}

/** The same, reworded, for a copy that is still waiting. */
export function formReminderEmail(
  form: { id: string; title: string },
  to: FormRecipient,
  dueAt: Date | null,
): EmailMessage {
  return invitation('reminder', form, to, dueAt);
}

/** The signer's own copy, attached, sent the moment they sign. */
export function formSignedEmail(input: {
  to: FormRecipient;
  title: string;
  signerName: string;
  signedAt: Date;
  pdf: { filename: string; content: Buffer };
}): EmailMessage {
  const copy = formEmails.signed;
  return {
    to: input.to.email,
    subject: copy.subject(input.title),
    paragraphs: [
      formEmails.greeting(input.to.familyName),
      copy.body(input.title, input.signerName, formatDateTime(input.signedAt)),
      copy.attached,
      formEmails.questions,
    ],
    button: { label: copy.button, href: `${siteUrl()}/portal/` },
    buttonAfter: 3,
    signOff: formEmails.signOff,
    attachments: [input.pdf],
  };
}
