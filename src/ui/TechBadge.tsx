import {
  Atom,
  Box,
  BrainCircuit,
  Code2,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe,
  Palette,
  PenTool,
  Smartphone,
  Workflow,
  Zap,
} from 'lucide-react';

function getTechIcon(name: string) {
  const key = name.toLowerCase();
  if (key.includes('react')) return <Atom className="h-3.5 w-3.5 text-sky-600" />;
  if (key.includes('next')) return <Globe className="h-3.5 w-3.5 text-slate-700" />;
  if (key.includes('typescript')) return <FileCode2 className="h-3.5 w-3.5 text-blue-600" />;
  if (key.includes('tailwind') || key.includes('nativewind'))
    return <Palette className="h-3.5 w-3.5 text-teal-600" />;
  if (key.includes('three')) return <Box className="h-3.5 w-3.5 text-indigo-600" />;
  if (
    key.includes('supabase') ||
    key.includes('postgres') ||
    key.includes('sqlite') ||
    key.includes('drizzle')
  )
    return <Database className="h-3.5 w-3.5 text-emerald-600" />;
  if (key.includes('expo')) return <Smartphone className="h-3.5 w-3.5 text-violet-600" />;
  if (key.includes('langchain') || key.includes('langgraph'))
    return <Workflow className="h-3.5 w-3.5 text-amber-600" />;
  if (key.includes('python')) return <BrainCircuit className="h-3.5 w-3.5 text-amber-600" />;
  if (key.includes('vite')) return <Zap className="h-3.5 w-3.5 text-amber-500" />;
  if (key.includes('vitest')) return <FlaskConical className="h-3.5 w-3.5 text-lime-600" />;
  if (key.includes('git')) return <GitBranch className="h-3.5 w-3.5 text-orange-600" />;
  if (key.includes('figma')) return <PenTool className="h-3.5 w-3.5 text-pink-600" />;
  return <Code2 className="h-3.5 w-3.5 text-slate-500" />;
}

export function TechBadge({
  name,
  variant = 'light',
}: {
  name: string;
  variant?: 'light' | 'dark';
}) {
  const styleClass =
    variant === 'light'
      ? 'border-slate-200 bg-slate-50 text-slate-700'
      : 'border-slate-700/80 bg-slate-800/70 text-slate-200';

  return (
    <li
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${styleClass}`}
    >
      {getTechIcon(name)}
      <span>{name}</span>
    </li>
  );
}
