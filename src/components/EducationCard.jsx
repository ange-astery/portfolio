import Chip from './Chip'

function EducationCard({
  name,
  role,
  period,
  current,
  Icon,
  logo,
  summary,
  highlight,
  topics,
}) {
  return (
    <article className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <header className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary-600 text-white">
          {logo ? (
            <img
              src={logo}
              alt={`${name} logo`}
              className="h-full w-full object-cover"
            />
          ) : (
            <Icon size={26} aria-hidden="true" />
          )}
        </div>

        <div>
          <h2 className="text-xl font-medium text-fg">{name}</h2>
          {period && <p className="text-sm text-muted">{period}</p>}
        </div>

        {current && (
          <span className="ml-auto flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-secondary-500"
            />
            Current
          </span>
        )}
      </header>

      <p className="mt-5 inline-block rounded-full border border-line px-3 py-1 text-sm text-muted">
        {role}
      </p>

      <div className="mt-4 space-y-3 leading-relaxed text-fg">
        {summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {highlight && (
        <p className="mt-5 border-l-2 border-secondary-500 pl-4 text-sm text-muted">
          {highlight}
        </p>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {topics.map((topic) => (
          <Chip key={topic}>{topic}</Chip>
        ))}
      </ul>
    </article>
  )
}

export default EducationCard
