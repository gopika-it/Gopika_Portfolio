import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  LayoutTemplate,
  Server,
  Smartphone,
  Terminal,
  Wind,
  Zap,
} from 'lucide-react';
import type { SkillIconKey } from '../data/skills';

export function SkillGlyph({
  icon,
  className = 'h-5 w-5',
}: {
  icon: SkillIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'c':
    case 'cpp':
      return <Cpu className={className} strokeWidth={1.7} />;
    case 'java':
    case 'python':
      return <Terminal className={className} strokeWidth={1.7} />;
    case 'html':
      return <LayoutTemplate className={className} strokeWidth={1.7} />;
    case 'css':
      return <Globe className={className} strokeWidth={1.7} />;
    case 'javascript':
    case 'typescript':
      return <Braces className={className} strokeWidth={1.7} />;
    case 'react':
      return <Code2 className={className} strokeWidth={1.7} />;
    case 'nodejs':
    case 'express':
      return <Server className={className} strokeWidth={1.7} />;
    case 'postgresql':
    case 'mongodb':
    case 'pgvector':
    case 'mysql':
      return <Database className={className} strokeWidth={1.7} />;
    case 'git':
      return <GitBranch className={className} strokeWidth={1.7} />;
    case 'github':
      return <Github className={className} strokeWidth={1.7} />;
    case 'vscode':
      return <FileCode2 className={className} strokeWidth={1.7} />;
    case 'vite':
      return <Zap className={className} strokeWidth={1.7} />;
    case 'tailwind':
      return <Wind className={className} strokeWidth={1.7} />;
    case 'expo':
      return <Smartphone className={className} strokeWidth={1.7} />;
    default:
      return <Layers className={className} strokeWidth={1.7} />;
  }
}

export const REFERENCE_PILL_BADGES: { label: string; icon: SkillIconKey }[] = [
  { label: 'React', icon: 'react' },
  { label: 'TS', icon: 'typescript' },
  { label: 'Node', icon: 'nodejs' },
  { label: 'PG', icon: 'postgresql' },
  { label: 'Java', icon: 'java' },
  { label: 'Py', icon: 'python' },
  { label: 'Git', icon: 'git' },
  { label: 'Expo', icon: 'expo' },
];
