import { Brain, Server, Smartphone } from 'lucide-react'

export const whoami = {
  role: 'Software engineer · Full-stack & mobile',
  intro: [
    "I'm a software engineer who builds mobile apps and backends, from the API to the screen. I graduated from IAI Cameroon in 2026 with an engineering degree in Software Engineering, and I'm now studying Computer Science & Networks at Polytech Dijon.",
    'I like turning real needs into working products: a healthcare follow-up platform built during my internship at SPAD Cameroon, an e-learning app with an offline mode, and an AI service for sign language.',
    'Astery is my lab: where I craft projects, test ideas and share what I learn.',
  ],
  focus: [
    {
      Icon: Smartphone,
      title: 'Mobile & web',
      text: 'Flutter and React interfaces, built to be clean and easy to maintain.',
    },
    {
      Icon: Server,
      title: 'Backends & APIs',
      text: 'Node.js/Express and FastAPI services, with secure sign-in and real-time features.',
    },
    {
      Icon: Brain,
      title: 'Applied AI',
      text: 'Learning machine learning step by step, from digit classification to sign-language recognition.',
    },
  ],
  journey: [
    {
      title: 'MEGA-IQUE',
      text: 'First steps in networking and computer maintenance.',
    },
    {
      title: 'IAI Cameroon',
      period: '2023 — 2026',
      text: 'Engineering degree in Software Engineering.',
    },
    {
      title: 'SPAD Cameroon',
      period: 'Jul — Aug 2026',
      text: 'Internship: built MySPAD and MySPAD PRO, a healthcare follow-up suite, then defended my final report.',
    },
    { title: 'Astery', text: 'My own lab for projects, learning and content.' },
    {
      title: 'Polytech Dijon',
      period: 'Now',
      text: 'Computer Science & Networks: electronics, networking (CCNA), C++, shell and English.',
    },
    {
      title: 'Next',
      text: 'Choosing a specialization: Software Engineering & AI (ILIA), Cybersecurity or Embedded Systems.',
      upcoming: true,
    },
  ],
  skills: {
    building: [
      'Flutter',
      'Dart',
      'React',
      'Node.js',
      'Express',
      'FastAPI',
      'Python',
      'MongoDB',
      'Firebase',
      'Git',
    ],
    learning: [
      'C++',
      'Shell',
      'CCNA',
      'Electronics',
      'Linux',
      'English (TOEIC)',
    ],
  },
  now: [
    'Building Stop at 5.00, a push-button timer game.',
    'Learning React by building this portfolio.',
    'Preparing the choice of my specialization.',
  ],
}
