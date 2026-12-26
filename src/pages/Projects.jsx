import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import Chip from '../components/Chip'
import PageHeader from '../components/PageHeader'
import { filters, projects } from '../content/projects'

function ProjectWindow({ slug, name, featured, Icon, tone, image, summary, points, stack, status, repo, demo }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`flex flex-col overflow-hidden rounded-3xl border border-line bg-surface ${featured ? 'sm:col-span-2' : ''}`}
    >
      <div className={`flex items-center gap-3 px-5 py-4 text-white ${tone}`}>
        <Icon size={22} aria-hidden="true" />
        <h2 className="text-lg font-medium">
          <Link to={`/projects/${slug}`} className="underline-offset-4 hover:underline">{name}</Link>
        </h2>
        {status && <span className="ml-auto text-sm">{status}</span>}
      </div>
      {image && <img src={image} alt={`Screenshot of ${name}`} className="aspect-video w-full object-cover" />}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-fg">{summary}</p>
        <Link to={`/projects/${slug}`} className="text-sm font-medium text-primary-700 dark:text-primary-400">View project</Link>
        {points && (
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}
        {stack.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2">
            {stack.map((item) => <Chip key={item}>{item}</Chip>)}
          </ul>
        )}
        {(repo || demo) && (
          <p className="flex gap-4 text-sm font-medium text-primary-700 dark:text-primary-400">
            {repo && <a href={repo} target="_blank" rel="noopener noreferrer">View code</a>}
            {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Open demo</a>}
          </p>
        )}
      </div>
    </motion.li>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter((p) => filter === 'All' || p.tags.includes(filter))

  return (
    <div className="mx-auto max-w-3xl px-6 pt-16 pb-36">
      <PageHeader title="Projects" intro="Things I have built and things I am building." />
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className="relative cursor-pointer rounded-full border border-line px-4 py-1.5 text-sm text-muted aria-pressed:text-white"
          >
            {filter === item && <motion.span layoutId="filter" className="absolute inset-0 rounded-full bg-primary-700" />}
            <span className="relative">{item}</span>
          </button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map(({ id, ...project }) => <ProjectWindow key={id} slug={id} {...project} />)}
        </AnimatePresence>
      </ul>
    </div>
  )
}

export default Projects
