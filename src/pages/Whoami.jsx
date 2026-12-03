import { Link } from 'react-router-dom'
import avatar from '../assets/avatar.webp'
import Avatar from '../components/Avatar'
import BackLink from '../components/BackLink'
import Section from '../components/Section'
import { profile } from '../content/profile'
import { whoami } from '../content/whoami'

function Chip({ children }) {
  return (
    <li className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg">
      {children}
    </li>
  )
}

function Whoami() {
  const { name } = profile

  return (
    <div className="mx-auto max-w-2xl px-6 py-6 pb-24">
      <div className="flex justify-center">
        <BackLink />
      </div>

      <header className="mt-12 flex flex-col items-center gap-4 text-center">
        <Avatar src={avatar} alt={`Portrait of ${name}`} size={112} />
        <h1 className="text-4xl font-medium tracking-tight text-fg sm:text-5xl">
          {name}
        </h1>
        <p className="rounded-full border border-line bg-surface px-4 py-1 text-sm text-muted">
          {whoami.role}
        </p>
      </header>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-fg">
        {whoami.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <Section title="What I do">
        <ul className="grid gap-4 sm:grid-cols-3">
          {whoami.focus.map(({ Icon, title, text }) => (
            <li
              key={title}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <Icon
                size={22}
                aria-hidden="true"
                className="text-primary-700 dark:text-primary-400"
              />
              <h3 className="mt-3 font-medium text-fg">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Journey">
        <ol className="ml-2 border-l border-line pl-6">
          {whoami.journey.map((step) => (
            <li key={step.title} className="relative pb-8 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[31px] h-2.5 w-2.5 rounded-full ${
                  step.upcoming
                    ? 'border border-dashed border-primary-600 bg-bg'
                    : 'bg-primary-600'
                }`}
              />
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h3 className="font-medium text-fg">{step.title}</h3>
                {step.period && (
                  <span className="text-sm text-muted">{step.period}</span>
                )}
              </div>
              <p className="mt-1 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Toolbox">
        <h3 className="mb-3 text-sm text-muted">Building with</h3>
        <ul className="flex flex-wrap gap-2">
          {whoami.skills.building.map((skill) => (
            <Chip key={skill}>{skill}</Chip>
          ))}
        </ul>
        <h3 className="mt-6 mb-3 text-sm text-muted">Learning now</h3>
        <ul className="flex flex-wrap gap-2">
          {whoami.skills.learning.map((skill) => (
            <Chip key={skill}>{skill}</Chip>
          ))}
        </ul>
      </Section>

      <Section title="Now">
        <ul className="space-y-2 text-fg">
          {whoami.now.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary-500"
              />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-16 flex justify-center">
        <Link
          to="/projects"
          className="rounded-full bg-primary-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-800"
        >
          See my projects
        </Link>
      </div>
    </div>
  )
}

export default Whoami
