import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { story } from '@/content/about';

export const metadata = {
  title: 'Our Story',
  description: story.lead,
};

export default function StoryPage() {
  return (
    <SiteShell>
      <PageHeader
        heading={story.heading}
        lead={story.lead}
        image={story.image}
        parent={{ label: 'About', href: '/about/' }}
      />

      <section className="section">
        <div className="container container--narrow prose reveal">
          {story.opening.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </section>

      {story.sections.map((s, i) => (
        <section key={s.heading} className={i % 2 === 0 ? 'section surface-alt' : 'section'}>
          <div className="container container--narrow prose reveal">
            <h2>{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </section>
      ))}

      <CtaBand
        heading="Add your family to it."
        body="We remain small on purpose, and there is usually room for one more."
        primary={{ label: 'Plan a visit', href: '/join/visit/' }}
        secondary={{ label: 'How to apply', href: '/join/apply/' }}
        surface="linen"
      />
    </SiteShell>
  );
}
