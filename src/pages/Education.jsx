import BackLink from '../components/BackLink'
import EducationCard from '../components/EducationCard'
import { education } from '../content/education'

function Education() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-6 pb-24">
      <div className="flex justify-center">
        <BackLink />
      </div>

      <header className="mt-12 text-center">
        <h1 className="text-4xl font-medium tracking-tight text-fg sm:text-5xl">
          Education
        </h1>
        <p className="mt-3 text-muted">{education.intro}</p>
      </header>

      <div className="mt-12 space-y-6">
        {education.stops.map((stop) => (
          <EducationCard key={stop.id} {...stop} />
        ))}
      </div>
    </div>
  )
}

export default Education
