import CtaBand from '@/components/CtaBand';
import Feature from '@/components/Feature';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { forMothers } from '@/content/community';

export const metadata = {
  title: 'For Mothers',
  description: forMothers.lead,
};

export default function ForMothersPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="For Mothers"
        heading={forMothers.heading}
        lead={forMothers.lead}
        image={forMothers.image}
        imageShape="portrait"
        parent={{ label: 'Our Community', href: '/community/' }}
      />

      <section className="section">
        <div className="container container--narrow prose reveal">
          {forMothers.intro.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section surface-alt">
        <div className="container">
          <div className="section-head reveal">
            <h2>{forMothers.asks.heading}</h2>
          </div>
          <div className="def-grid def-grid--2 def-grid--prose reveal">
            {forMothers.asks.items.map((item) => (
              <div key={item.name} className="def">
                <h3>{item.name}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reveal">
          <Feature
            heading={forMothers.motherCulture.heading}
            body={forMothers.motherCulture.body}
            image={forMothers.motherCulture.image}
            reverse
          />
        </div>
      </section>

      <CtaBand
        heading={forMothers.cta.heading}
        body={forMothers.cta.body}
        primary={forMothers.cta.primary}
        surface="linen"
      />
    </SiteShell>
  );
}
