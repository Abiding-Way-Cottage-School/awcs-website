import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { apply } from '@/content/join';
import { school } from '@/content/site';

export const metadata = { title: 'Apply', description: apply.lead };

export default function ApplyPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Apply"
        heading={apply.heading}
        lead={apply.lead}
        parent={{ label: 'Join Us', href: '/join/' }}
      />

      <section className="section">
        <div className="container container--narrow">
          <div className="prose reveal">
            {apply.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          <h2 className="reveal" style={{ marginTop: 'clamp(3rem, 6vw, 4.5rem)' }}>
            {apply.process.heading}
          </h2>
          <ul className="ruled-list numbered reveal" style={{ marginTop: '1.5rem' }}>
            {apply.process.steps.map((step) => (
              <li key={step.name}>
                <p className="item-title">{step.name}</p>
                <p className="item-body">{step.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight surface-alt">
        <div className="container container--narrow panel panel--outline reveal">
          <h2>{apply.registration.heading}</h2>
          <div className="prose" style={{ marginTop: '1rem' }}>
            {apply.registration.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading={apply.cta.heading}
        body={apply.cta.body}
        primary={apply.cta.primary}
        address={school.email}
        surface="linen"
      />
    </SiteShell>
  );
}
