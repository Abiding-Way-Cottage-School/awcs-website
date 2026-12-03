import Link from 'next/link';

import Photo from '@/components/Photo';

/**
 * The opener on every interior page: breadcrumb, eyebrow, heading, lead, photo.
 *
 * The photograph is optional. Practical pages and the section landing pages
 * open on their text alone, and the header closes up to a single column.
 *
 * Leave `eyebrow` out when the heading already is the page's name ("Our
 * story."); the breadcrumb then shows the parent section by itself.
 */
export default function PageHeader({
  eyebrow,
  heading,
  lead,
  image,
  imageShape = 'landscape',
  parent,
}: {
  eyebrow?: string;
  heading: string;
  lead?: string;
  image?: string;
  /** Landscape suits most pages; use portrait when the photograph is of people. */
  imageShape?: 'landscape' | 'portrait';
  parent?: { label: string; href: string };
}) {
  return (
    <header className="page-header">
      <div
        className={
          image
            ? 'container page-header__inner'
            : 'container page-header__inner page-header__inner--text'
        }
      >
        <div>
          {parent ? (
            <p className="breadcrumb">
              <Link href={parent.href}>{parent.label}</Link>
              {eyebrow ? (
                <>
                  <span aria-hidden="true">·</span>
                  {eyebrow}
                </>
              ) : null}
            </p>
          ) : eyebrow ? (
            <p className="eyebrow">{eyebrow}</p>
          ) : null}
          <h1>{heading}</h1>
          {lead ? <span className="lead">{lead}</span> : null}
        </div>

        {image ? (
          <Photo src={image} shape={imageShape} preload sizes="(min-width: 60rem) 45vw, 100vw" />
        ) : null}
      </div>
    </header>
  );
}
