import Link from 'next/link';

import { signedForms } from '@/content/portal-forms';
import type { SignedFormSummary } from '@/lib/dal/forms';
import { formatDate } from '@/lib/format';

import { signedCopyHref } from './links';

/**
 * The forms a family has signed, each with its record to read again or
 * save. The download is a plain link, not a `Link`: it is a file from a
 * route handler, and there is nothing to prefetch.
 */
export default function SignedFormsList({ items }: { items: SignedFormSummary[] }) {
  return (
    <ul className="portal-list">
      {items.map((item) => (
        <li key={item.assignmentId} className="portal-task">
          <div>
            <p className="portal-task__title">{item.title}</p>
            <p className="portal-task__meta">
              {signedForms.signed(item.signerName, formatDate(item.signedAt))}
            </p>
          </div>
          <div className="portal-task__links">
            <Link href={`/portal/forms/${item.assignmentId}/`} className="link-more">
              {signedForms.view}
            </Link>
            <a href={signedCopyHref(item.assignmentId)} className="link-more" download>
              {signedForms.download}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
