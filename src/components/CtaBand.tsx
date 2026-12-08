import Link from 'next/link';

type Action = { label: string; href: string };

/** The closing invitation on most pages. */
export default function CtaBand({
  eyebrow,
  heading,
  body,
  primary,
  secondary,
  under,
  address,
  surface = 'alt',
}: {
  eyebrow?: string;
  /** Left out where the closing words are a single sentence with no heading of their own. */
  heading?: string;
  /** One paragraph, or several when the closing words run to more than one. */
  body?: string | string[];
  primary?: Action;
  secondary?: Action;
  /** A quieter action set beneath the buttons as a text link. */
  under?: Action;
  /** An email address set in plain type beneath the button, for anyone who would sooner copy it. */
  address?: string;
  surface?: 'alt' | 'linen' | 'dark';
}) {
  const surfaceClass =
    surface === 'dark'
      ? 'surface-dark'
      : surface === 'linen'
        ? 'surface-linen'
        : 'surface-alt';

  const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

  const render = (action: Action, variant: string) =>
    isExternal(action.href) ? (
      <a className={`btn ${variant}`} href={action.href}>
        {action.label}
      </a>
    ) : (
      <Link className={`btn ${variant}`} href={action.href}>
        {action.label}
      </Link>
    );

  return (
    <section className={`section ${surfaceClass} cta`}>
      <div className="container container--narrow reveal">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {heading ? <h2 style={{ marginTop: eyebrow ? '1.25rem' : 0 }}>{heading}</h2> : null}
        {(Array.isArray(body) ? body : body ? [body] : []).map((p, i) => (
          <p
            key={p.slice(0, 40)}
            className="lead"
            style={{ marginTop: heading || eyebrow || i > 0 ? '1rem' : 0 }}
          >
            {p}
          </p>
        ))}
        {primary || secondary ? (
          <div className="cta__actions">
            {primary ? render(primary, 'btn-primary') : null}
            {secondary ? render(secondary, 'btn-ghost') : null}
          </div>
        ) : null}
        {address ? (
          <p className="cta__under">
            <a className="cta__address" href={`mailto:${address}`}>
              {address}
            </a>
          </p>
        ) : null}
        {under ? (
          <p className="cta__under">
            {isExternal(under.href) ? (
              <a className="link-more" href={under.href}>
                {under.label}
              </a>
            ) : (
              <Link className="link-more" href={under.href}>
                {under.label}
              </Link>
            )}
          </p>
        ) : null}
      </div>
    </section>
  );
}
