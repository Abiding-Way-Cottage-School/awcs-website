import CardGrid from '@/components/CardGrid';
import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { aboutIndex } from '@/content/about';

export const metadata = {
  title: 'About',
  description: aboutIndex.lead,
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow={aboutIndex.eyebrow}
        heading={aboutIndex.heading}
        lead={aboutIndex.lead}
      />
      <section className="section">
        <div className="container reveal">
          <CardGrid cards={aboutIndex.cards} columns={3} />
        </div>
      </section>
      <CtaBand
        heading="Come and see for yourself."
        body="The best way to get to know us is to visit."
        primary={{ label: 'Plan a visit', href: '/join/visit/' }}
        surface="linen"
      />
    </SiteShell>
  );
}
