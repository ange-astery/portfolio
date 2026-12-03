import { GraduationCap, Network, Wrench } from 'lucide-react'

export const education = {
  intro: 'From networks and hardware, to software, and now both together.',
  stops: [
    {
      id: 'megaique',
      name: 'MEGA-IQUE',
      role: 'Networking & computer maintenance',
      period: '',
      Icon: Wrench,
      logo: null, // later: import a logo from src/assets/education/
      summary: [
        'My first steps in IT: an introduction to networking and to the maintenance of computers. This is where I started to understand how machines and networks work.',
      ],
      topics: ['Networking basics', 'Computer maintenance', 'Hardware'],
    },
    {
      id: 'iai',
      name: 'IAI Cameroon',
      role: 'Engineering degree in Software Engineering',
      period: '2023 — 2026',
      Icon: GraduationCap,
      logo: null,
      summary: [
        "Three years at the Institut Africain d'Informatique, where I built my foundation in full-stack and mobile development, with Flutter, Node.js, Python and Git, and personal projects on the side.",
      ],
      highlight:
        'I closed the degree with an internship at SPAD Cameroon and a final report on the analysis, design and development of an intelligent multiplatform medical follow-up system.',
      topics: ['Flutter', 'Node.js', 'Python', 'Git'],
    },
    {
      id: 'polytech',
      name: 'Polytech Dijon',
      role: 'Computer Science & Networks',
      period: 'Now',
      current: true,
      Icon: Network,
      logo: null,
      summary: [
        "An engineering school in Dijon, France. I'm deepening what sits underneath software: electronics, networking, operating systems and low-level programming, with English (TOEIC) on the side.",
        'Next, I will choose a specialization: Software Engineering & AI (ILIA), Cybersecurity or Embedded Systems.',
      ],
      topics: [
        'Electronics',
        'Networking (CCNA)',
        'Linux',
        'C++',
        'Shell',
        'IoT',
        'English (TOEIC)',
      ],
    },
  ],
}
