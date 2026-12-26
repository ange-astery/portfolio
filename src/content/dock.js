import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import { FolderKanban, GraduationCap, House, Mail, Terminal } from 'lucide-react'
import { profile } from './profile'

// Pages that open inside the site
export const dockPages = [
  { id: 'home', label: 'Home', Icon: House, tone: 'bg-primary-800', to: '/' },
  {
    id: 'whoami',
    label: 'Whoami',
    Icon: Terminal,
    tone: 'bg-primary-600',
    to: '/whoami',
  },
  {
    id: 'education',
    label: 'Education',
    Icon: GraduationCap,
    tone: 'bg-primary-700',
    to: '/education',
  },
  {
    id: 'projects',
    label: 'Projects',
    Icon: FolderKanban,
    tone: 'bg-secondary-500',
    to: '/projects',
  },
]

// External links, shown after the separator
export const dockLinks = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    Icon: FaLinkedinIn,
    tone: 'bg-[#0a66c2]',
    href: 'https://www.linkedin.com/in/ange-orelien-fosso-77a4aa24b',
  },
  {
    id: 'github',
    label: 'GitHub',
    Icon: FaGithub,
    tone: 'bg-neutral-800 dark:bg-neutral-700',
    href: 'https://github.com/ange-astery',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    Icon: FaInstagram,
    tone: 'bg-linear-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]',
    href: 'https://www.instagram.com/ange.astery/',
  },
  // The Mail icon only appears once you fill `email` in profile.js
  ...(profile.email
    ? [
        {
          id: 'mail',
          className: 'hidden sm:block',
          label: 'Mail',
          Icon: Mail,
          // save your downloaded icon as public/icons/gmail.png
          image: '/icons/gmail.png',
          tone: 'bg-primary-500',
          href: `mailto:${profile.email}`,
        },
      ]
    : []),
]
