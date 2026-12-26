import { Brain, GraduationCap, HeartPulse, Landmark, LayoutGrid, Timer } from 'lucide-react'

export const filters = ['All', 'Mobile', 'Backend', 'AI', 'Systems']

// Optional per project: year, role, image: '/projects/x.webp', repo: 'https://…', demo: 'https://…'
export const projects = [
  {
    id: 'macin',
    name: 'MACIN',
    featured: true,
    Icon: GraduationCap,
    tone: 'bg-primary-700',
    summary: 'An e-learning platform designed for an African context, with lessons you can keep offline.',
    points: [
      'Video, PDF and article lessons, streamed from Cloudflare R2 or read from the device',
      'Web admin panel built with Express and EJS',
      'FastAPI AI agent that works with several LLM providers',
    ],
    stack: ['Flutter', 'Firestore', 'FastAPI', 'Express', 'Cloudflare R2'],
    tags: ['Mobile', 'Backend', 'AI'],
  },
  {
    id: 'myspad',
    name: 'MySPAD and MySPAD PRO',
    year: '2026',
    role: 'Intern developer',
    featured: true,
    Icon: HeartPulse,
    tone: 'bg-secondary-600',
    summary: 'A healthcare follow-up suite for elderly people at home, built during my internship at SPAD Cameroon.',
    points: [
      'One app for patients and families, one for care staff',
      'A shared Node.js backend with email code verification',
      'A separate AI service that supports staff and takes no clinical decisions',
    ],
    stack: ['Flutter', 'Node.js', 'Express', 'MongoDB', 'FastAPI'],
    tags: ['Mobile', 'Backend', 'AI'],
  },
  {
    id: 'sign',
    name: 'Sign language AI service',
    Icon: Brain,
    tone: 'bg-primary-500',
    summary: 'An AI service for sign-language recognition, part of my machine learning path.',
    stack: ['Python'],
    tags: ['AI'],
  },
  {
    id: 'bank',
    name: 'Bank management system',
    Icon: Landmark,
    tone: 'bg-neutral-700',
    summary: 'A C++ banking application for learning classes, exceptions and build tools.',
    stack: ['C++', 'Makefile', 'CMake', 'Git'],
    tags: ['Systems'],
    status: 'In progress',
  },
  {
    id: 'stop',
    name: 'Stop at 5.00',
    Icon: Timer,
    tone: 'bg-secondary-500',
    summary: 'A push-button timer game: stop the clock as close to five seconds as you can.',
    stack: [],
    tags: [],
    status: 'In progress',
  },
  {
    id: 'portfolio',
    name: 'This portfolio',
    Icon: LayoutGrid,
    tone: 'bg-primary-600',
    summary: 'A desktop-like site where pages open from a dock, in light and dark themes.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Motion'],
    tags: [],
  },
]
