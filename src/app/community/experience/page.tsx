import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { experience } from '@/content/community';

export const metadata = {
  title: 'The Abiding Way Experience',
  description: experience.lead,
};

export default function ExperiencePage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="The Abiding Way Experience"
        heading={experience.heading}
        lead={experience.lead}
        image={experience.image}
        imageShape="portrait"
        parent={{ label: 'Our Community', href: '/community/' }}
      />

      <section className="section">
        <div className="container container--narrow prose reveal">
          {experience.intro.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section surface-alt">
        <div className="container">
          <div className="def-grid def-grid--2 def-grid--prose reveal" style={{ marginTop: 0 }}>
            {experience.marks.map((m) => (
              <div key={m.name} className="def">
                <h3>{m.name}</h3>
                {m.body.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight surface-slate statement">
        <div className="container reveal">
          <blockquote>
            {experience.refrain.text.split('\n').map((line) => (
              <span key={line} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          </blockquote>
        </div>
      </section>

      <CtaBand
        heading={experience.cta.heading}
        body={experience.cta.body}
        primary={{ label: 'Plan a visit', href: '/join/visit/' }}
        surface="linen"
      />
    </SiteShell>
  );
}
