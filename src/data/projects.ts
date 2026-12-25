export type ProjectOwnership = 'individual' | 'collaborative' | 'experiment';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  tagline?: string;
  ownership: ProjectOwnership;
  categoryLabel: string;
  yearNote?: string;
  featured?: boolean;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  myContribution: string[];
  architectureNote?: string;
  workflowStages?: { title: string; detail: string }[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  disclaimer?: string;
  previewVariant:
    | 'recall'
    | 'student'
    | 'xoxo'
    | 'drug'
    | 'currency'
    | 'facility360'
    | 'vinaa'
    | 'agrivet'
    | 'hackmate'
    | 'waterscope';
  metaHighlights: ProjectMetric[];
}

export const INDIVIDUAL_PROJECTS: ProjectItem[] = [
  {
    slug: 'recall',
    number: '01',
    title: 'RECALL',
    subtitle: 'AI-Powered Learning Platform',
    tagline: 'Everything You Learn, Connected.',
    ownership: 'individual',
    categoryLabel: 'Individual · Flagship Full-Stack AI Project',
    yearNote: '2nd Year B.Tech',
    featured: true,
    shortDescription:
      'An AI-powered learning application designed to help students capture, understand, organize, test and retain learning materials.',
    fullDescription:
      'RECALL is a full-stack, AI-assisted personalized learning and knowledge-management platform built to turn uploaded study materials — including PDFs, notes, images, screenshots, videos, and web pages — into structured summaries, interactive quizzes, flashcards, and source-aware tutoring conversations.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'pgvector',
      'Groq API',
      'Capacitor',
    ],
    features: [
      'Learning material uploads across PDFs, notes, images, screenshots, videos, and web pages.',
      'AI-generated concise summaries from uploaded study content.',
      'AI Tutor enabling material-based contextual conversations.',
      'Flashcard generation and structured review workflows.',
      'Interactive AI-assisted quizzes to check understanding.',
      'Revision planning and learning library organization.',
      'Learning progress tracking with persistent learning history.',
      'Separated frontend, backend API, and PostgreSQL + pgvector deployment architecture.',
    ],
    myContribution: [
      'Designed and built the full-stack application across frontend, Express.js API, and PostgreSQL + pgvector database layers.',
      'Implemented material upload, summarization, flashcard, quiz, revision, and AI Tutor workflows.',
      'Configured separated deployments: React frontend on Vercel, Express backend on Render, and managed PostgreSQL on Neon.',
      'Maintained environment-based secret handling and Capacitor mobile project scaffolding.',
    ],
    architectureNote:
      'Frontend hosted on Vercel (React + TypeScript + Vite + Tailwind CSS), API hosted on Render (Node.js + Express.js), and managed PostgreSQL with pgvector on Neon for persistent storage and vector search operations.',
    githubUrl: 'https://github.com/gopika-it/RECALL',
    liveUrl: 'https://recall-web-mauve.vercel.app/',
    image: '/images/projects/recall.png',
    imageAlt: 'RECALL — Everything You Learn, Connected application screen',
    imageFit: 'contain',
    previewVariant: 'recall',
    metaHighlights: [
      { label: 'Frontend', value: 'Vercel' },
      { label: 'Backend', value: 'Render API' },
      { label: 'Database', value: 'Neon + pgvector' },
    ],
  },
  {
    slug: 'student-management',
    number: '02',
    title: 'Student Management System',
    subtitle: 'Full-Stack CRUD Application',
    ownership: 'individual',
    categoryLabel: 'Individual · Full-Stack Web Application',
    yearNote: '2nd Year B.Tech',
    featured: true,
    shortDescription:
      'A full-stack application designed to manage student information through structured records, search, filtering, and CRUD operations.',
    fullDescription:
      'Built using React.js, Node.js, Express.js, and PostgreSQL 17, the Student Management System centralizes student registration, directory browsing, searching, filtering, and persistent record updates behind a clean REST API.',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    features: [
      'Dashboard overview displaying student records.',
      'Add new student records with personal, academic, and contact fields.',
      'View registered students in a structured directory.',
      'Update existing student records with form validation.',
      'Delete student records with PostgreSQL persistence.',
      'Search and filtering across stored student entries.',
      'Backend REST API endpoints (/api/health, /api/students).',
    ],
    myContribution: [
      'Built the React frontend interface, student forms, and directory view.',
      'Created Express.js route and controller layers connected to PostgreSQL via the pg client.',
      'Defined the relational schema in database/schema.sql and validated CRUD operations end-to-end.',
    ],
    architectureNote:
      'React.js frontend communicating over HTTP REST endpoints with a Node.js + Express.js server connected to PostgreSQL 17.',
    githubUrl: 'https://github.com/gopika-it/student_management_system',
    image: '/images/projects/student-management.jpg',
    imageAlt: 'Student Management System overview graphic',
    imageFit: 'contain',
    previewVariant: 'student',
    metaHighlights: [
      { label: 'Operations', value: 'Full CRUD' },
      { label: 'API Layer', value: 'Express REST' },
      { label: 'Storage', value: 'PostgreSQL 17' },
    ],
  },
  {
    slug: 'xoxo',
    number: '03',
    title: 'XOXO — Tic Tac Toe',
    subtitle: 'Interactive Browser Game',
    ownership: 'individual',
    categoryLabel: 'Individual · Frontend & Git Workflow',
    yearNote: '1st Year B.Tech',
    featured: true,
    shortDescription:
      'An interactive Tic Tac Toe game developed to demonstrate frontend development, game-state logic, and multi-branch Git workflows.',
    fullDescription:
      'XOXO is a browser-based Tic Tac Toe game built with HTML, CSS, and JavaScript and deployed on Render. It serves as my first website deployment project, combining clean turn management, automated win/draw detection, and Git branching/pull-request practice.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
    features: [
      'Interactive 3×3 gameplay board preventing moves on occupied cells.',
      'Turn management with real-time game status updates.',
      'Automatic horizontal, vertical, and diagonal winner detection.',
      'Draw detection when the board fills without a winner.',
      'Instant game restart functionality.',
      'Responsive interface deployed publicly on Render.',
    ],
    myContribution: [
      'Implemented the UI structure, styling, and JavaScript game-state logic independently.',
      'Practiced Git branching, pull requests, and merging through a multi-branch workflow.',
      'Deployed the live application on Render.',
    ],
    githubUrl: 'https://github.com/gopika-it/xoxo_game',
    liveUrl: 'https://xoxo-game-83i6.onrender.com',
    image: '/images/projects/xoxo.jpg',
    imageAlt: 'XOXO Tic Tac Toe game icon',
    imageFit: 'contain',
    previewVariant: 'xoxo',
    metaHighlights: [
      { label: 'Hosting', value: 'Render Live' },
      { label: 'Workflow', value: 'Git Branches & PRs' },
      { label: 'Modes Noted', value: '2P & Vs Computer' },
    ],
  },
  {
    slug: 'ai-drug-detector',
    number: '04',
    title: 'AI-Based Drug Detector',
    subtitle: 'Image-Based Binary Classification',
    ownership: 'individual',
    categoryLabel: 'Individual · Machine Learning Experiment',
    featured: false,
    shortDescription:
      'An AI-based image classification project involving Kaggle dataset preparation, TensorFlow model training, and prediction evaluation.',
    fullDescription:
      'A Python and TensorFlow / Keras binary image classification project trained on a publicly available Kaggle dataset to distinguish between Drug and Non-Drug image categories. Input images are preprocessed before loading the saved model (`model.h5`) and mapping predictions through `labels.txt`.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'Kaggle Dataset', 'Machine Learning'],
    features: [
      'Binary image classification pipeline (Drug vs. Non-Drug).',
      'Dataset collection, preprocessing, cleaning, and preparation from Kaggle.',
      'Model training workflow exploring TensorFlow / Keras image classification.',
      'Pre-trained model loading (`model.h5`) and label mapping (`labels.txt`).',
      'Test-data evaluation workflow for generating predictions on sample images.',
    ],
    myContribution: [
      'Prepared and organized image folders and dataset preprocessing steps.',
      'Trained and ran evaluation scripts using Python and TensorFlow.',
      'Documented the repository setup and educational usage disclaimer.',
    ],
    disclaimer:
      'Developed strictly for educational purposes and ML experimentation. Predictions are experimental and must not be used for medical, forensic, or law-enforcement decisions. No specific accuracy metric or custom architecture is claimed.',
    githubUrl: 'https://github.com/gopika-it/Drug_Detector',
    image: '/images/projects/drug-detector.jpg',
    imageAlt: 'AI-Based Drug Detector project visual',
    imageFit: 'cover',
    previewVariant: 'drug',
    metaHighlights: [
      { label: 'Task', value: 'Binary Classification' },
      { label: 'Dataset', value: 'Kaggle Images' },
      { label: 'Model File', value: 'model.h5' },
    ],
  },
  {
    slug: 'currency-converter',
    number: '05',
    title: 'Currency Converter',
    subtitle: 'Live Exchange Rate Web App',
    ownership: 'individual',
    categoryLabel: 'Individual · Frontend & API Practice',
    featured: false,
    shortDescription:
      'A responsive currency conversion web application built with HTML, CSS, and JavaScript using the live open.er-api.com exchange rate API.',
    fullDescription:
      'A lightweight frontend web application created to practice asynchronous JavaScript API requests, DOM manipulation, currency selection dropdowns, country flag updates, and user input validation. Verified directly from the repository source code (`app.js`), it fetches conversion rates from `https://open.er-api.com/v6/latest`.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Exchange Rate API'],
    features: [
      'Live exchange rate fetching via open.er-api.com (`BASE_URL` verified in repository).',
      'Dynamic currency dropdowns with country code mappings and flag updates.',
      'Default USD to INR pair with instant recalculation on currency change.',
      'Input validation ensuring empty or non-positive amounts safely default to 1.',
      'Responsive layout built for desktop and mobile screens.',
    ],
    myContribution: [
      'Built the responsive HTML/CSS interface and asynchronous JavaScript conversion logic.',
      'Connected dropdown change events and validation directly to live API responses.',
    ],
    githubUrl: 'https://github.com/gopika-it/currency_converter',
    image: '/images/projects/currency-converter.jpg',
    imageAlt: 'Currency Converter symbols graphic featuring USD, GBP, EUR, and INR',
    imageFit: 'contain',
    previewVariant: 'currency',
    metaHighlights: [
      { label: 'API Source', value: 'open.er-api.com' },
      { label: 'Core Logic', value: 'Async Fetch API' },
      { label: 'Default Pair', value: 'USD → INR' },
    ],
  },
];

export const COLLABORATIVE_PROJECTS: ProjectItem[] = [
  {
    slug: 'facility360',
    number: '06',
    title: 'Facility360',
    subtitle: 'Facility Management Platform',
    ownership: 'collaborative',
    categoryLabel: 'Collaborative Project · Team Application',
    featured: true,
    shortDescription:
      'A collaborative facility management application supporting role-based workflows and department supervisor management across MEP, Housekeeping, and Security.',
    fullDescription:
      'Facility360 is a team-built facility management platform structured around operational workflows and role-based dashboards. Within the team, my work focuses on supervisor dashboard interfaces, department supervisor management, debugging frontend issues, and supporting integration between frontend and backend services.',
    technologies: ['JavaScript', 'React', 'Expo', 'Node.js', 'REST APIs'],
    features: [
      'Role-based facility management dashboards and operational workflows.',
      'Department supervisor management spanning MEP, Housekeeping, and Security.',
      'Coordinated frontend and backend REST API integration.',
      'Iterative debugging and interface enhancements across team sprints.',
    ],
    myContribution: [
      'Working on supervisor dashboard development.',
      'Improving department supervisor management for MEP, Housekeeping, and Security.',
      'Supporting role-based workflows across the application.',
      'Implementing and debugging frontend functionality.',
      'Working on frontend/backend integration alongside teammates.',
    ],
    disclaimer:
      'This is a collaborative team project. The items listed under My Contribution describe my specific area of work rather than sole ownership of the entire platform.',
    image: '/images/projects/facility360.jpg',
    imageAlt: 'Facility360 modern residential buildings and property key visual',
    imageFit: 'cover',
    previewVariant: 'facility360',
    metaHighlights: [
      { label: 'Role Scope', value: 'Supervisor UI & API' },
      { label: 'Departments', value: 'MEP · HK · Security' },
      { label: 'Type', value: 'Collaborative' },
    ],
  },
  {
    slug: 'vinaa',
    number: '07',
    title: 'VINAA',
    subtitle: 'Collaborative Application Development',
    ownership: 'collaborative',
    categoryLabel: 'Collaborative Project · Web Application',
    featured: false,
    shortDescription:
      'A collaborative application development project centered on complaint management workflows, dashboard interfaces, and team integration.',
    fullDescription:
      'VINAA is a collaborative web application project where I contribute to complaint management functionality, dashboard interface improvements, issue debugging, and frontend/backend integration alongside the development team.',
    technologies: ['Web Application Technologies', 'Dashboard UI', 'Frontend / Backend Integration'],
    features: [
      'Complaint management workflow screens and status interactions.',
      'Dashboard interface updates for clarity and usability.',
      'Ongoing debugging and cross-layer integration support.',
    ],
    myContribution: [
      'Working on complaint management functionality.',
      'Improving dashboard interfaces.',
      'Debugging application issues reported during development.',
      'Supporting frontend/backend integration as part of the team.',
    ],
    disclaimer:
      'Collaborative team project — listed contributions reflect my assigned development tasks rather than independent ownership of the complete system.',
    previewVariant: 'vinaa',
    metaHighlights: [
      { label: 'Focus', value: 'Complaints & UI' },
      { label: 'Work Style', value: 'Team Integration' },
      { label: 'Type', value: 'Collaborative' },
    ],
  },
  {
    slug: 'agrivet-ai',
    number: '08',
    title: 'AgriVet AI',
    subtitle: 'AI-Powered Livestock Management',
    ownership: 'collaborative',
    categoryLabel: 'Collaborative Project · Web & Mobile Platform',
    featured: true,
    shortDescription:
      'A collaborative livestock management platform digitizing livestock records with multilingual voice-assisted mobile workflows in Tamil, English, and Hindi.',
    fullDescription:
      'AgriVet AI is a collaborative livestock management platform designed to organize livestock-related information and improve accessibility through multilingual voice interaction. My contribution centers on the React Native mobile application (Expo + TypeScript), REST API integration, and voice-assisted workflows in Tamil, English, and Hindi.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'React Native',
      'Expo',
      'TypeScript',
      'Groq AI',
    ],
    features: [
      'Digital livestock record and information management workflows.',
      'React Native + Expo mobile interface built with TypeScript.',
      'Multilingual voice interaction supporting Tamil, English, and Hindi.',
      'Speech recognition and spoken response workflows for accessibility.',
      'Voice-assisted navigation inside the mobile application.',
      'REST API integration backed by Node.js, Express.js, and MongoDB.',
    ],
    myContribution: [
      'Working on the React Native mobile application using Expo and TypeScript.',
      'Integrating mobile application components with backend REST APIs.',
      'Developing multilingual voice interaction workflows (Tamil, English, Hindi).',
      'Working on speech recognition and spoken responses.',
      'Supporting voice-assisted application navigation.',
      'Testing and debugging mobile functionality across flows.',
    ],
    disclaimer:
      'Collaborative project. Designed for livestock information management and accessible voice workflows — it does not claim medical or veterinary diagnosis capabilities.',
    image: '/images/projects/agrivet-ai.jpg',
    imageAlt: 'AgriVet AI livestock management visual with cattle and tablet dashboard',
    imageFit: 'cover',
    previewVariant: 'agrivet',
    metaHighlights: [
      { label: 'Mobile Stack', value: 'Expo + TypeScript' },
      { label: 'Voice Languages', value: 'TA · EN · HI' },
      { label: 'Type', value: 'Collaborative' },
    ],
  },
  {
    slug: 'hackmate',
    number: '09',
    title: 'HackMate',
    subtitle: 'AI Hackathon Assistant',
    ownership: 'collaborative',
    categoryLabel: 'Collaborative Project · AI Planning Workflow',
    featured: false,
    shortDescription:
      'A collaborative AI-powered platform helping hackathon participants analyze problem statements, explore solutions, select stacks, and prepare pitches.',
    fullDescription:
      'HackMate is a collaborative AI-assisted platform created to support hackathon teams from initial problem-statement reading through pitch preparation. The core workflow spans problem statement analysis, solution generation, technology stack recommendation, and presentation content generation.',
    technologies: ['Python', 'Generative AI', 'Groq API', 'LangChain', 'RAG', 'Prompt Engineering'],
    features: [
      'Problem Statement Analyzer to process uploaded statements and extract requirements.',
      'Solution Generator outlining possible solution approaches.',
      'Technology Stack Recommender suggesting suitable tooling options.',
      'Pitch and Presentation Generator supporting project planning and deck drafting.',
    ],
    workflowStages: [
      { title: '01 · Problem Statement Analyzer', detail: 'Processes uploaded hackathon problem statements and extracts relevant requirements.' },
      { title: '02 · Solution Generator', detail: 'Helps participants brainstorm and structure possible solution approaches.' },
      { title: '03 · Tech Stack Recommender', detail: 'Suggests suitable technologies aligned with project scope.' },
      { title: '04 · Pitch & Presentation Generator', detail: 'Supports organizing project planning outputs into presentation content.' },
    ],
    myContribution: [
      'Working on the intelligent problem statement analysis workflow.',
      'Contributing to application workflow development and feature integration.',
      'Supporting user experience improvements across the planning flow.',
    ],
    disclaimer:
      'Collaborative project — I do not claim individual ownership of the entire platform. The public GitHub repository currently serves as a placeholder with code publication in progress.',
    githubUrl: 'https://github.com/gopika-it/HackMate',
    image: '/images/projects/hackmate.jpg',
    imageAlt: 'HackMate hackathon brainstorming and problem-solving visual',
    imageFit: 'cover',
    previewVariant: 'hackmate',
    metaHighlights: [
      { label: 'Workflow', value: '4 AI Stages' },
      { label: 'My Focus', value: 'Analyzer & UX' },
      { label: 'Type', value: 'Collaborative' },
    ],
  },
];

export const GITHUB_ADDITIONAL_PROJECTS: ProjectItem[] = [
  {
    slug: 'waterscope',
    number: 'GH',
    title: 'WaterScope',
    subtitle: 'Geospatial Monitoring for Watershed Interventions',
    ownership: 'experiment',
    categoryLabel: 'GitHub Repository · Additional Exploration',
    shortDescription:
      'Additional TypeScript repository found on GitHub exploring geospatial monitoring for watershed interventions with React 19, Vite, and Leaflet.',
    fullDescription:
      'Discovered directly via public GitHub repository metadata (`metadata.json` and `package.json`), WaterScope is a React 19 + TypeScript + Vite web application focused on geospatial monitoring for watershed interventions, integrating Leaflet mapping, Express, Motion, Tailwind CSS, and `@google/genai`.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Express.js', 'Motion', 'Gemini GenAI SDK'],
    features: [
      'Geospatial watershed monitoring interface concept (from repo metadata).',
      'Interactive mapping powered by Leaflet.',
      'Full TypeScript React 19 + Vite frontend setup with Express backend dependency.',
    ],
    myContribution: [
      'Published as a public repository under github.com/gopika-it/Waterscope.',
      'Listed here directly from verified GitHub repository metadata to keep the portfolio complete.',
    ],
    disclaimer:
      'Detailed README documentation has not yet been added to the repository; summary reflects verified metadata.json and package.json contents only.',
    githubUrl: 'https://github.com/gopika-it/Waterscope',
    previewVariant: 'waterscope',
    metaHighlights: [
      { label: 'Mapping', value: 'Leaflet' },
      { label: 'Language', value: 'TypeScript' },
      { label: 'Source', value: 'GitHub Repo' },
    ],
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  ...INDIVIDUAL_PROJECTS,
  ...COLLABORATIVE_PROJECTS,
  ...GITHUB_ADDITIONAL_PROJECTS,
];

export const FEATURED_PROJECTS: ProjectItem[] = ALL_PROJECTS.filter((p) => p.featured);
