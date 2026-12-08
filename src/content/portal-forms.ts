import { school } from './site';

/**
 * Copy for the Forms module: the directors' forms pages, the family signing
 * page, the emails about a form, and the signed copy a director can download.
 * Chrome copy lives in portal.ts.
 */

export const adminFormsPage = {
  eyebrow: 'Admin',
  heading: 'Forms.',
  listLabel: 'All forms',
  lead: 'Agreements families sign in the portal. Write one here, then send it to the families it applies to.',
  columns: {
    title: 'Form',
    version: 'Version',
    status: 'Status',
    assigned: 'Sent to',
    signed: 'Signed',
    updated: 'Updated',
  },
  status: { active: 'Active', retired: 'Retired' },
  empty: 'No forms yet. Write the first one below.',
  newHeading: 'New form',
  newLead:
    'Plain text. Leave a blank line between paragraphs; the portal sets them as paragraphs for the family to read.',
};

export const adminFormPage = {
  eyebrow: 'Forms',
  back: 'All forms',
  versionLabel: (version: number) => `Version ${version}`,
  retired: 'This form is retired. Families cannot sign it until it is restored.',
  editHeading: 'Text of the form',
  editNote:
    'Once a form has been sent to anyone, saving a change makes a new version. Families who signed the old version keep their signature; anyone who has not yet signed is sent the new version straight away, with the same due date.',
  assignHeading: 'Send to families',
  assignLead: 'Families who already have this version are not listed.',
  assignAllLabel: 'Send to every active family',
  assignSelectLabel: 'Or choose families',
  dueLabel: 'Due date (optional)',
  notifyLabel: 'Email each family to let them know',
  notifyHint:
    'The email names the form, gives the due date if there is one, and links to the portal. Untick it to send the form quietly; it still appears on their home page.',
  assignButton: 'Send form',
  assignPending: 'Sending…',
  assignEmpty: 'Every active family already has this version.',
  noFamilies: 'There are no active family accounts yet. Add families under Users first.',
  signaturesHeading: 'Signatures',
  signaturesEmpty: 'This form has not been sent to anyone yet.',
  actionsColumn: 'Actions',
  columns: {
    family: 'Family',
    version: 'Version',
    sent: 'Sent',
    due: 'Due',
    status: 'Status',
    signed: 'Signed',
  },
  rowStatus: {
    signed: 'Signed',
    waiting: 'Waiting',
    superseded: 'Superseded',
  },
  signedBy: (name: string) => `by ${name}`,
  emailed: (date: string) => `Emailed ${date}`,
  notEmailed: 'Not emailed',
  download: 'Download signed copy',
  remind: 'Email a reminder',
  remindConfirm: 'Email this family a reminder to sign?',
  remove: 'Remove',
  removeConfirm: 'Remove this family from the form?',
  retire: 'Retire this form',
  retireConfirm: 'Retire it? Families will no longer be asked to sign.',
  restore: 'Restore this form',
  restoreConfirm: 'Restore it so families can sign again?',
  confirmYes: 'Yes, go ahead',
  confirmNo: 'Cancel',
};

export const formEditor = {
  titleLabel: 'Title',
  bodyLabel: 'Text',
  bodyHint: 'Blank lines separate paragraphs.',
  create: 'Create form',
  creating: 'Creating…',
  save: 'Save changes',
  saving: 'Saving…',
  savedSame: 'Saved.',
  savedNewVersion: (version: number) => `Saved as version ${version}.`,
  created: 'Form created.',
};

export const adminFormsMessages = {
  notFound: 'That form no longer exists.',
  invalid: 'Check the highlighted fields.',
  chooseFamilies: 'Choose at least one family, or send to every active family.',
  assigned: (count: number) =>
    count === 0
      ? 'Nobody new to send to; every family chosen already has this version.'
      : count === 1
        ? 'Sent to 1 family.'
        : `Sent to ${count} families.`,
  assignedAndEmailed: (count: number) =>
    count === 1 ? 'Sent to 1 family, and emailed them.' : `Sent to ${count} families, and emailed them.`,
  assignedEmailFailed: (count: number, addresses: string[]) =>
    `The form was sent to ${count === 1 ? '1 family' : `${count} families`} and is on their home page, but the email did not go out to ${addresses.join(', ')}. Use “Email a reminder” below to try again.`,
  assignedEmailOff: (count: number) =>
    `The form was sent to ${count === 1 ? '1 family' : `${count} families`} and is on their home page, but email is not set up on this server, so nobody was emailed.`,
  reminded: 'Reminder emailed.',
  remindFailed: 'The reminder could not be sent just now. Try again in a minute.',
  remindOff: 'Email is not set up on this server, so the reminder was not sent.',
  remindNotWaiting: 'This copy is no longer waiting for a signature.',
  removed: 'Removed.',
  removeSigned: 'A signed form cannot be removed.',
  retired: 'Form retired.',
  restored: 'Form restored.',
};

export const familyFormPage = {
  eyebrow: 'Form',
  back: 'Back to home',
  due: (date: string) => `Please sign by ${date}.`,
  notFound: {
    heading: 'We could not find that form.',
    body: 'It may have been withdrawn, or the link may have a small error in it. Your open forms are listed on the home page.',
  },
  signed: (name: string, date: string) => `Signed by ${name} on ${date}.`,
  signedNote: 'The text below is the form exactly as it was signed.',
  download: 'Download your signed copy (PDF)',
  retired: 'This form has been withdrawn by the directors; there is nothing to sign.',
  superseded:
    'The directors have updated this form since this copy was sent to you. The current version is listed on the home page.',
  signHeading: 'Sign this form',
  esign:
    'Signing here is signing for real. Under the federal ESIGN Act (15 U.S.C. § 7001) and Florida’s Uniform Electronic Transaction Act (Fla. Stat. § 668.50), a signature made electronically carries the same legal weight as one made with a pen.',
  paper: `If you would rather sign on paper, do not sign here. Write to ${school.email} and a director will give you a paper copy.`,
  nameLabel: 'Your full legal name',
  nameHint: 'Typed as your signature, exactly as you would sign on paper.',
  agreeLabel: 'I confirm each of the statements above.',
  button: 'Sign',
  pending: 'Signing…',
  record:
    'When you sign, we record your typed name, the email address of the account you are signed in with, the date and time, your internet (IP) address and browser, and the text of the form exactly as shown above. We email you a copy of the signed form, and you can download it from the portal at any time.',
};

/**
 * What a family confirms when they sign. The whole statement is stored with
 * the signature, so a record always shows the wording that was on the screen
 * that day; changing it here changes it for signatures made from now on and
 * leaves earlier records as they were.
 *
 * It is general wording for a typed electronic signature, written to say the
 * four things such a signature needs said: that the form was read, that the
 * signer agrees to sign electronically, that the typed name is meant as a
 * signature, and that the signer is the adult entitled to sign. It has not
 * been reviewed by an attorney.
 */
export const signatureStatement = {
  intro: 'By typing my full legal name below and choosing Sign, I confirm that:',
  items: [
    'I have read this form in full and I understand it.',
    'I am signing it electronically, and I agree to use an electronic record and an electronic signature in place of a paper form signed by hand.',
    'I intend my typed name to be my legal signature. It has the same force and effect as my handwritten signature, and I agree to be bound by this form exactly as if I had signed it on paper.',
    `I am at least 18 years old, and I am the parent or legal guardian of the child or children my family has enrolled at ${school.name}, with the authority to sign this form for myself and on their behalf.`,
  ],
};

/** The statement as one block of text, for the record: intro, then one item to a line. */
export function signatureStatementText(): string {
  return [signatureStatement.intro, ...signatureStatement.items.map((item) => `- ${item}`)].join('\n');
}

/**
 * What the signing page asked a family to confirm before the statement above
 * existed. A signature with no statement stored was made under this wording,
 * and its signed copy says so.
 */
export const earlierSignatureStatement = 'I have read this form and agree to it.';

/** The family home's list of forms already signed. */
export const signedForms = {
  heading: 'Signed forms',
  lead: 'Forms you have signed. Each one is kept exactly as it was when you signed it.',
  signed: (name: string | null, date: string) =>
    name ? `Signed by ${name} on ${date}` : `Signed on ${date}`,
  view: 'View',
  download: 'Download PDF',
};

/** The emails the Forms module sends. Plain sentences; the layout is in lib/email. */
export const formEmails = {
  greeting: (familyName: string | null) => (familyName ? `Dear ${familyName} family,` : 'Hello,'),
  signOff: `${school.directors.map((d) => d.name).join(' and ')}\n${school.name}`,
  questions: `Questions? Reply to this email or write to ${school.email}.`,

  assigned: {
    subject: (title: string) => `A form to sign: ${title}`,
    body: (title: string) =>
      `We have a form for you to read and sign in the Family Portal: ${title}.`,
    due: (date: string) => `Please sign it by ${date}.`,
    button: 'Read and sign the form',
    how: 'The link opens the Family Portal. If you are not signed in, enter this email address there and we will send you a sign-in link.',
  },

  reminder: {
    subject: (title: string) => `Reminder: ${title} is waiting for your signature`,
    body: (title: string) =>
      `A gentle reminder that this form is still waiting for your signature in the Family Portal: ${title}.`,
    due: (date: string) => `It is due by ${date}.`,
    button: 'Read and sign the form',
    how: 'The link opens the Family Portal. If you are not signed in, enter this email address there and we will send you a sign-in link.',
  },

  signed: {
    subject: (title: string) => `Your signed copy: ${title}`,
    body: (title: string, name: string, date: string) =>
      `Thank you. ${name} signed “${title}” on ${date}.`,
    attached:
      'A copy of the signed form is attached for your records. You can also download it from the Family Portal at any time.',
    button: 'Open the Family Portal',
  },
};

/** The words on the signed copy a director or the family downloads. */
export const signedCopy = {
  kicker: 'Signed electronically through the Family Portal',
  version: (version: number) => `Version ${version}`,
  signatureHeading: 'Electronic signature',
  statementLead: 'The signer confirmed this statement when signing:',
  signatureLabel: 'Signature (typed)',
  rows: {
    signedBy: 'Signed by',
    signedAt: 'Date and time',
    family: 'Family account',
    email: 'Account email',
    ip: 'Internet (IP) address',
    browser: 'Browser',
    form: 'Form',
    record: 'Record',
  },
  unknown: 'Not recorded',
  /** When the address was not captured at signing, the account's present one stands in. */
  emailNow: (email: string) => `${email} (the account’s address today; not recorded at signing)`,
  closing:
    'The text of the form above is exactly what was on the signer’s screen at the moment of signing. This copy is produced from the record the Family Portal keeps: the typed name, the account, the date and time, the network address and the browser.',
  footer: (title: string, record: string, page: number, pages: number) =>
    `${school.name} · ${title} · Record ${record} · Page ${page} of ${pages}`,
  filename: (title: string, name: string, day: string) => `${title} - signed by ${name} - ${day}.pdf`,
};

export const familyFormMessages = {
  nameRequired: 'Type your full name.',
  nameTooLong: 'Keep your name under 120 characters.',
  agreeRequired: 'Tick the box to confirm the statements before you sign.',
  notYours: 'That form is not assigned to you.',
  alreadySigned: 'This form has already been signed.',
  retired: 'This form has been withdrawn and cannot be signed.',
  superseded: 'This form was updated after you opened it. Reload the page to read and sign the current version.',
};
