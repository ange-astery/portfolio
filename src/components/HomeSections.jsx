import { Link } from 'react-router-dom'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import Chip from './Chip'
import CopyEmail from './CopyEmail'
import Section from './Section'

// The toolbox follows your projects, so there is one list to maintain
const tools = [...new Set(projects.flatMap((p) => p.stack))]

function HomeSections() {
  return (
    <div className="mx-auto max-w-3xl space-y-20 px-6 py-16">
      <Section title="Selected work">
        <ul className="divide-y divide-line border-y border-line">
          {projects.filter((p) => p.featured).map(({ id, name, summary, Icon, tone }) => (
            <li key={id}>
              <Link to={`/projects/${id}`} className="group flex items-center gap-4 py-5">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white ${tone}`}>
                  <Icon aria-hidden="true" size={22} />
                </span>
                <span>
                  <span className="block text-lg font-medium text-fg group-hover:underline">{name}</span>
                  <span className="block text-muted">{summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Toolbox">
        <ul className="flex flex-wrap gap-2">
          {tools.map((tool) => <Chip key={tool}>{tool}</Chip>)}
        </ul>
      </Section>

      <Section title="Get in touch">
        <p className="mb-4 text-lg text-muted">Have a project or an opportunity in mind? Write to me.</p>
        {profile.email && (
          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${profile.email}`} className="rounded-full bg-primary-700 px-5 py-2.5 font-medium text-white">Send an email</a>
            <CopyEmail email={profile.email} />
          </div>
        )}
      </Section>
    </div>
  )
}

export default HomeSections
