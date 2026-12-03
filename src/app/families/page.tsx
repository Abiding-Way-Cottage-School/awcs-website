import CardGrid from '@/components/CardGrid';
import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { familiesIndex } from '@/content/families';

export const metadata = { title: 'Families', description: familiesIndex.lead };

export default function FamiliesPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow={familiesIndex.eyebrow}
        heading={familiesIndex.heading}
        lead={familiesIndex.lead}
      />
      <section className="section">
        <div className="container reveal">
          <CardGrid cards={familiesIndex.cards} columns={3} />
        </div>
      </section>
      <CtaBand
        heading="Still have a question?"
        body="Read the FAQ, or ask us when you visit."
        primary={{ label: 'Read the FAQ', href: '/families/faq/' }}
        secondary={{ label: 'Plan a visit', href: '/join/visit/' }}
        surface="linen"
      />
    </SiteShell>
  );
}
