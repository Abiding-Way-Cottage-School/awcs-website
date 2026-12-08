/**
 * Where a signed copy is downloaded as a PDF. `assignmentId` is the family's
 * copy, not the form. The route handler decides who may have it; the
 * trailing slash matches `trailingSlash: true`.
 */
export function signedCopyHref(assignmentId: string): string {
  return `/api/forms/signed/${encodeURIComponent(assignmentId)}/`;
}
