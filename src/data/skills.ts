export type SkillIconKey =
  | 'c'
  | 'java'
  | 'python'
  | 'cpp'
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'typescript'
  | 'nodejs'
  | 'express'
  | 'postgresql'
  | 'mongodb'
  | 'pgvector'
  | 'mysql'
  | 'git'
  | 'github'
  | 'vscode'
  | 'vite'
  | 'tailwind'
  | 'expo';

export interface SkillItem {
  name: string;
  note: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    summary: 'Core languages used across coursework, algorithmic problem-solving, and machine learning experiments.',
    items: [
      { name: 'C', note: 'Systems fundamentals & syntax', icon: 'c' },
      { name: 'Java', note: 'OOP & DSA practice', icon: 'java' },
      { name: 'Python', note: 'TensorFlow & AI workflows', icon: 'python' },
      { name: 'C++ (Basics)', note: 'Foundational problem-solving', icon: 'cpp' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    summary: 'Building responsive, accessible interfaces with structured state management and typed components.',
    items: [
      { name: 'HTML', note: 'Semantic document structure', icon: 'html' },
      { name: 'CSS', note: 'Responsive layouts & styling', icon: 'css' },
      { name: 'JavaScript', note: 'DOM, async APIs & game logic', icon: 'javascript' },
      { name: 'React', note: 'Component-driven UIs', icon: 'react' },
      { name: 'TypeScript', note: 'Static types across web & mobile', icon: 'typescript' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    summary: 'Server-side application logic, REST API endpoints, and frontend-to-database integration.',
    items: [
      { name: 'Node.js', note: 'JavaScript runtime environment', icon: 'nodejs' },
      { name: 'Express.js', note: 'REST API routing & middleware', icon: 'express' },
    ],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    summary: 'Persistent storage for structured records, document collections, and vector-based search.',
    items: [
      { name: 'PostgreSQL', note: 'Relational schemas & CRUD', icon: 'postgresql' },
      { name: 'MongoDB', note: 'Document data modeling', icon: 'mongodb' },
      { name: 'pgvector', note: 'Vector operations in RECALL', icon: 'pgvector' },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools and Technologies',
    summary: 'Everyday development, build, styling, mobile, and version-control tooling.',
    items: [
      { name: 'Git', note: 'Branching & merge workflows', icon: 'git' },
      { name: 'GitHub', note: 'PRs, reviews & hosting', icon: 'github' },
      { name: 'VS Code', note: 'Primary code editor', icon: 'vscode' },
      { name: 'Vite', note: 'Frontend dev server & bundler', icon: 'vite' },
      { name: 'Tailwind CSS', note: 'Utility-first interface styling', icon: 'tailwind' },
      { name: 'Expo', note: 'React Native mobile workflow', icon: 'expo' },
    ],
  },
];

export const CORE_CONCEPTS = [
  'Object-Oriented Programming',
  'Data Structures',
  'Problem Solving',
  'CRUD Operations',
  'REST API Integration',
  'Manual APK Testing & Bug Reporting',
  'Git Branching & Pull Requests',
  'SQL & Relational Modeling',
];
