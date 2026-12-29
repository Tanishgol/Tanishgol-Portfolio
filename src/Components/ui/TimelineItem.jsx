export default function TimelineItem({
  logo,
  logoAlt,
  title,
  subtitle,
  meta,
  extra,
  points,
  tags,
}) {
  return (
    <article className="card-lift relative grid gap-5 rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6 md:grid-cols-[120px_1fr]">
      <div className="flex items-start justify-center md:justify-start">
        <div className="flex h-20 w-full max-w-[140px] items-center justify-center rounded-2xl bg-white p-3">
          <img src={logo} alt={logoAlt} loading="lazy" decoding="async" className="max-h-14 w-auto object-contain" />
        </div>
      </div>

      <div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{subtitle}</p>
            {extra ? <p className="mt-1 text-sm text-muted">{extra}</p> : null}
          </div>
          <p className="text-sm font-semibold text-muted">{meta}</p>
        </div>

        {points?.length ? (
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            {points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {tags?.length ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-semibold text-muted">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
