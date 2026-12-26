import EducationCard from '../components/EducationCard'
import PageHeader from '../components/PageHeader'
import { education } from '../content/education'

function Education() {
  return (
    <div className="mx-auto max-w-2xl px-6 pt-16 pb-36">
      <PageHeader title="Education" intro={education.intro} />

      <div className="space-y-6">
        {education.stops.map((stop) => (
          <EducationCard key={stop.id} {...stop} />
        ))}
      </div>
    </div>
  )
}

export default Education
