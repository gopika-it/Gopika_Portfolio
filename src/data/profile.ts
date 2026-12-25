export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
  current?: boolean;
}

export const PROFILE = {
  name: 'Gopika S',
  displayFirst: 'GOPIKA',
  displayLast: 'S',
  masthead: 'PORTFOLIO',
  roles: [
    'Software Developer',
    'B.Tech Information Technology Student',
    'Full-Stack Development Enthusiast',
  ],
  headline: 'Building Ideas Into Digital Experiences.',
  heroDescription:
    'An Information Technology student exploring software engineering, full-stack development and AI-powered applications. I enjoy transforming ideas into practical, user-focused technology solutions.',
  location: 'Tiruppur, Tamil Nadu, India',
  shortLocation: 'Tiruppur, IN',
  email: 'sgopika776@gmail.com',
  links: {
    github: 'https://github.com/gopika-it',
    linkedin: 'https://www.linkedin.com/in/gopika-sasi-kumar/',
    leetcode: 'https://leetcode.com/u/Gopika_IT/',
  },
  languages: ['English', 'Tamil', 'Malayalam', 'Hindi'],
  academicHighlight: {
    degree: 'B.Tech — Information Technology',
    institution: 'Nandha Engineering College, Erode',
    period: '2025–2029',
    cgpa: '9.2',
  },
  leetcodeCount: '195+',
  technicalInterests: [
    {
      title: 'Full-Stack Web Engineering',
      description:
        'Structuring React and TypeScript interfaces backed by Node.js, Express REST APIs, and relational data in PostgreSQL.',
    },
    {
      title: 'Backend & Data Workflows',
      description:
        'Designing reliable CRUD endpoints, persistent database schemas, vector-backed retrieval with pgvector, and clean API integrations.',
    },
    {
      title: 'AI-Assisted Applications',
      description:
        'Exploring how language models, RAG workflows, and multilingual voice interaction can turn complex tasks into usable student and domain tools.',
    },
    {
      title: 'Data Structures & Testing Discipline',
      description:
        'Practicing algorithmic thinking daily on LeetCode (195+ problems solved) alongside manual QA, bug reporting, and disciplined Git workflows.',
    },
  ],
  education: [
    {
      id: 'btech-it',
      degree: 'B.Tech — Information Technology',
      institution: 'Nandha Engineering College',
      location: 'Erode, Tamil Nadu',
      period: '2025–2029',
      scoreLabel: 'CGPA',
      scoreValue: '9.2',
      current: true,
      highlights: [
        'Building full-stack web applications and AI-assisted projects alongside coursework.',
        'ISTE Student Member with active participation in technical paper presentations and hackathons.',
        'Consistent problem-solving practice with 195+ problems solved on LeetCode.',
      ],
    },
    {
      id: 'class-xii',
      degree: 'Higher Secondary (Class XII)',
      institution: 'Jaivabai Model Girls Higher Secondary School',
      location: 'Tiruppur, Tamil Nadu',
      period: 'Completed',
      scoreLabel: 'Percentage',
      scoreValue: '88%',
      highlights: [
        'Strong academic foundation leading into undergraduate Information Technology studies.',
      ],
    },
    {
      id: 'class-x',
      degree: 'Secondary (Class X)',
      institution: 'Jaivabai Model Girls Higher Secondary School',
      location: 'Tiruppur, Tamil Nadu',
      period: 'Completed',
      scoreLabel: 'Percentage',
      scoreValue: '87%',
      highlights: [
        'Developed early analytical curiosity and balanced academic discipline.',
      ],
    },
  ] as EducationEntry[],
  aboutIntro:
    'I am Gopika S, a B.Tech Information Technology student at Nandha Engineering College, Erode (2025–2029), based in Tiruppur, Tamil Nadu. I focus on turning clear requirements into working software — from REST APIs and PostgreSQL schemas to responsive React interfaces and AI-assisted learning tools.',
  learningPhilosophy:
    'Build, break, inspect, repeat. Rather than stopping at tutorials, I test concepts by shipping small working versions, using Git branches and pull requests cleanly, debugging real state issues, and keeping written documentation clear enough for a teammate to step in.',
  problemSolvingJourney:
    'With 195+ problems solved on LeetCode, I treat data structures and algorithms as everyday engineering practice — strengthening how I break down edge cases, reason about time and space tradeoffs, and debug backend logic with patience.',
  careerInterests:
    'I am working toward a Software Development Engineer role where I can contribute across full-stack architecture, backend APIs, reliable testing practices, and thoughtfully integrated AI features.',
} as const;
