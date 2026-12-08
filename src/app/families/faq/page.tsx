import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SiteShell from '@/components/SiteShell';
import { faq } from '@/content/families';

export const metadata = {
  title: 'FAQ',
  description: 'Answers to the questions families ask most about Abiding Way Cottage School.',
};

export default function FaqPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="FAQ"
        heading={faq.heading}
        lead={faq.lead}
        parent={{ label: 'Families', href: '/families/' }}
      />

      <section className="section">
        <div className="container container--narrow">
          {faq.groups.map((group) => (
            <div key={group.name} className="faq-group reveal">
              <span className="eyebrow">{group.name}</span>
              <div className="faq-list">
                {group.items.map((item) => (
                  <details key={item.q} className="faq-item">
                    <summary>{item.q}</summary>
                    <div className="faq-item__answer">
                      {item.a.map((block) =>
                        typeof block === 'string' ? (
                          <p key={block.slice(0, 40)}>{block}</p>
                        ) : (
                          <ul key={block[0]} className="marker-list marker-list--prose">
                            {block.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        ),
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        heading={faq.cta.heading}
        body={faq.cta.body}
        primary={faq.cta.primary}
        surface="linen"
      />
    </SiteShell>
  );
}
