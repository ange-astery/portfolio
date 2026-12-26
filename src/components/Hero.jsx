import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import avatar from '../assets/avatar.webp'
import Avatar from './Avatar'
import PillItem from './PillItem'
import HomeSections from './HomeSections'
import CopyEmail from './CopyEmail'
import Status from './Status'
import ThemeToggle from './ThemeToggle'
import TopPill from './TopPill'
import Typewriter from './Typewriter'
import { profile } from '../content/profile'
import { typingPhrases } from '../content/typing'

function Hero() {
  const { name } = profile
  const year = new Date().getFullYear()

  return (
    <>
    <section className="flex min-h-[90svh] flex-col items-center px-6 pt-6">
      <TopPill>
        <ThemeToggle />
        {profile.cv && (
          <PillItem
            Icon={FileText}
            label="CV"
            href={profile.cv}
            download
          />
        )}
        {profile.email && <CopyEmail email={profile.email} />}
      </TopPill>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-12 text-center">
        <Avatar src={avatar} alt={`Portrait of ${name}`} size={112} />

        <p className="text-lg text-muted">{name}</p>

        <h1 className="max-w-3xl text-5xl leading-tight font-medium tracking-tight text-balance text-fg sm:text-6xl md:text-7xl">
          Full-stack developer{' '}
          <span className="text-primary-700 dark:text-primary-400">&</span>{' '}
          builder
        </h1>

        <Typewriter
          phrases={typingPhrases}
          className="min-h-14 max-w-xl text-lg text-muted sm:min-h-8"
        />

        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/projects" className="rounded-full bg-primary-700 px-6 py-2.5 font-medium text-white">View my work</Link>
          <Link to="/whoami" className="rounded-full border border-line px-6 py-2.5 font-medium text-fg">Who I am</Link>
        </div>

        <Status />
      </div>

    </section>
    <HomeSections />
    <footer className="px-6 pb-32 text-center text-sm text-muted">
      © {year} {name}
    </footer>
    </>
  )
}

export default Hero
