import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import Chip from '../components/Chip'
import PageHeader from '../components/PageHeader'
import { projects } from '../content/projects'
import ComingSoon from './ComingSoon'

function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.id === slug)

  if (!project) return <ComingSoon title="Project not found" />

  const { name, summary, points, stack, tags, image, repo, demo } = project
  // Only the fields you have filled in are shown
  const facts = [
    ['Year', project.year],
    ['Category', tags.join(', ')],
    ['Role', project.role],
    ['Status', project.status],
  ].filter(([, value]) => value)

  return (
    <article className="mx-auto max-w-2xl px-6 pt-8 pb-36">
      <BackLink to="/projects" label="All projects" />
      <div className="mt-10">
        <PageHeader title={name} intro={summary} />
      </div>

      {facts.length > 0 && (
        <dl className="grid grid-cols-2 gap-4 border-y border-line py-5">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-fg">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {image && <img src={image} alt={`Screenshot of ${name}`} className="mt-8 w-full rounded-2xl border border-line" />}

      {points && (
        <ul className="mt-8 list-disc space-y-2 pl-5 text-lg text-fg">
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      )}

      {stack.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-2">
          {stack.map((item) => <Chip key={item}>{item}</Chip>)}
        </ul>
      )}

      {(repo || demo) && (
        <p className="mt-8 flex gap-6 font-medium text-primary-700 dark:text-primary-400">
          {repo && <a href={repo} target="_blank" rel="noopener noreferrer">View code</a>}
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Open demo</a>}
        </p>
      )}
    </article>
  )
}

export default ProjectDetail
