import SignedFormsList from '@/components/portal/forms/SignedFormsList';
import PaymentsPanel from '@/components/portal/home/PaymentsPanel';
import TaskList from '@/components/portal/home/TaskList';
import { signedForms } from '@/content/portal-forms';
import { familyHome } from '@/content/portal-payments';
import { requireUser } from '@/lib/dal';
import { listSignedFormsFor } from '@/lib/dal/forms';
import { listPaymentsFor } from '@/lib/dal/payments';
import { listTasksFor } from '@/lib/dal/tasks';

export const dynamic = 'force-dynamic';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * The family home: what needs doing, the payments in full, then the forms
 * already signed, which appear once there is one.
 *
 * `?denied=1` is a family account that tried an /admin page; `?signed=1`
 * is the Forms module landing here after a signature. Both are one-line
 * notices above the tasks.
 */
export default async function PortalHomePage({ searchParams }: { searchParams: SearchParams }) {
  const user = await requireUser();
  const { denied, signed } = await searchParams;

  const [tasks, payments, signedList] = await Promise.all([
    listTasksFor(user.id),
    listPaymentsFor(user.id),
    listSignedFormsFor(user.id),
  ]);

  return (
    <>
      <header className="portal-page-head">
        <p className="eyebrow">{familyHome.eyebrow}</p>
        <h1>{familyHome.heading(user.familyName)}</h1>
        <span className="lead">{familyHome.lead}</span>
      </header>

      {denied ? (
        <p className="portal-notice" role="status">
          {familyHome.denied}
        </p>
      ) : null}
      {signed ? (
        <p className="portal-notice" role="status">
          {familyHome.signed}
        </p>
      ) : null}

      <section className="portal-section" aria-labelledby="tasks">
        <h2 id="tasks">{familyHome.tasks.heading}</h2>
        <TaskList tasks={tasks} />
      </section>

      <section className="portal-section" id="payments" aria-labelledby="payments-heading">
        <h2 id="payments-heading">{familyHome.payments.heading}</h2>
        <PaymentsPanel payments={payments} />
      </section>

      {signedList.length > 0 ? (
        <section className="portal-section" id="signed-forms" aria-labelledby="signed-forms-heading">
          <h2 id="signed-forms-heading">{signedForms.heading}</h2>
          <p className="portal-section__lead">{signedForms.lead}</p>
          <SignedFormsList items={signedList} />
        </section>
      ) : null}
    </>
  );
}
