import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { tuition } from '@/content/families';

export const metadata = { title: 'Tuition & Enrollment', description: tuition.lead };

export default function TuitionPage() {
  return (
    <SiteShell>
      <PageHeader
        heading={tuition.heading}
        lead={tuition.lead}
        parent={{ label: 'Families', href: '/families/' }}
      />

      <section className="section">
        <div className="container">
          <div className="prose reveal">
            {tuition.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <CtaBand body={tuition.cta.body} primary={tuition.cta.primary} surface="linen" />
    </SiteShell>
  );
}
