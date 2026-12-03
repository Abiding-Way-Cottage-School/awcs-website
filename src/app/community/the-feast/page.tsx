import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { theFeast } from '@/content/community';

export const metadata = {
  title: 'The Feast',
  description: theFeast.lead,
};

export default function TheFeastPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="The Feast"
        heading={theFeast.heading}
        lead={theFeast.lead}
        image={theFeast.image}
        parent={{ label: 'Our Community', href: '/community/' }}
      />

      <section className="section">
        <div className="container container--narrow prose reveal">
          {theFeast.intro.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </section>

      {/* The three groups side by side, each a ruled list of its subjects. */}
      <section className="section surface-alt">
        <div className="container">
          <div className="def-grid def-grid--3 reveal" style={{ marginTop: 0 }}>
            {theFeast.groups.map((group) => (
              <div key={group.name} className="def">
                <h2>{group.name}</h2>
                <ul className="ruled-list" style={{ marginTop: '1rem' }}>
                  {group.subjects.map((s) => (
                    <li key={s.name}>
                      <p className="item-title">{s.name}</p>
                      <p className="item-body">{s.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight surface-slate statement">
        <div className="container reveal">
          <blockquote>
            {theFeast.quote.text}
            <cite>{theFeast.quote.cite}</cite>
          </blockquote>
        </div>
      </section>

      <CtaBand
        heading="Taste it on a Wednesday."
        body="The feast makes more sense in a room than on a list."
        primary={{ label: 'Plan a visit', href: '/join/visit/' }}
        secondary={{ label: 'Our philosophy', href: '/about/philosophy/' }}
        surface="linen"
      />
    </SiteShell>
  );
}
