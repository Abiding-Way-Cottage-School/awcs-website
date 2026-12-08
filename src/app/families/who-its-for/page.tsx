import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { whoItsFor } from '@/content/families';

export const metadata = { title: "Who It's For", description: whoItsFor.lead };

export default function WhoItsForPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Who It's For"
        heading={whoItsFor.heading}
        lead={whoItsFor.lead}
        image={whoItsFor.image}
        imageShape="portrait"
        parent={{ label: 'Families', href: '/families/' }}
      />

      <section className="section">
        <div className="container">
          <div className="prose reveal">
            {whoItsFor.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          <div className="section-head reveal" style={{ marginTop: 'clamp(3rem, 6vw, 4.5rem)' }}>
            <h2>{whoItsFor.groups.heading}</h2>
            <span className="lead">{whoItsFor.groups.lead}</span>
          </div>

          {/* The age groups youngest first, each a name and its ages beside a paragraph. */}
          <ol className="schedule reveal" style={{ marginTop: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
            {whoItsFor.groups.items.map((group) => (
              <li key={group.name}>
                <div>
                  <h3 className="schedule__label">{group.name}</h3>
                  <span className="eyebrow def__label">{group.ages}</span>
                </div>
                <p className="schedule__note">{group.body}</p>
              </li>
            ))}
          </ol>

          <p className="prose reveal" style={{ marginTop: '1.5rem' }}>
            {whoItsFor.groups.note}
          </p>
        </div>
      </section>

      <section className="section surface-alt">
        <div className="container container--narrow reveal">
          <h2>{whoItsFor.atHome.heading}</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            {whoItsFor.atHome.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          <h3 style={{ marginTop: 'clamp(2rem, 4vw, 2.75rem)' }}>{whoItsFor.atHome.listHeading}</h3>
          <ul className="marker-list marker-list--prose" style={{ marginTop: '0.75rem' }}>
            {whoItsFor.atHome.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight">
        <div className="container container--narrow reveal">
          <h2>{whoItsFor.commitment.heading}</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            {whoItsFor.commitment.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight surface-alt">
        <div className="container container--narrow reveal">
          <h2>{whoItsFor.rightFit.heading}</h2>
          <p className="prose" style={{ marginTop: '1.25rem' }}>
            {whoItsFor.rightFit.listHeading}
          </p>
          <ul className="marker-list marker-list--prose" style={{ marginTop: '0.75rem' }}>
            {whoItsFor.rightFit.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        heading={whoItsFor.cta.heading}
        body={whoItsFor.cta.body}
        primary={whoItsFor.cta.primary}
        surface="linen"
      />
    </SiteShell>
  );
}
