import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { aDay } from '@/content/community';

export const metadata = {
  title: 'A Day at Abiding Way',
  description: aDay.intro,
};

export default function ADayPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="A Day at Abiding Way"
        heading={aDay.heading}
        image={aDay.image}
        parent={{ label: 'Our Community', href: '/community/' }}
      />

      <section className="section">
        <div className="container">
          <p className="prose reveal">{aDay.intro}</p>

          <div className="section-head reveal" style={{ marginTop: 'clamp(3rem, 6vw, 4.5rem)' }}>
            <h2>{aDay.rhythm.heading}</h2>
          </div>

          <ol className="schedule reveal" style={{ marginTop: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
            {aDay.rhythm.parts.map((part) => (
              <li key={part.name}>
                <h3 className="schedule__label">{part.name}</h3>
                <p className="schedule__note">{part.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-tight surface-alt">
        <div className="container container--narrow reveal">
          <h2>{aDay.everyAge.heading}</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            {aDay.everyAge.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow reveal">
          <h2>{aDay.bring.heading}</h2>
          <ul className="marker-list" style={{ marginTop: '1.25rem' }}>
            {aDay.bring.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        heading={aDay.cta.heading}
        body={aDay.cta.body}
        primary={aDay.cta.primary}
        surface="linen"
      />
    </SiteShell>
  );
}
