import {
  Brain,
  Database,
  Layout,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

export type Panel = {
  title: string;
  icon: LucideIcon;
  color: string;
  version: string;
};

export const PANEL_CONFIGS: Panel[] = [
  { title: 'NHANH', icon: Layout, color: 'text-slate-400', version: '1' },
  { title: 'THINKING', icon: Brain, color: 'text-blue-600', version: '2' },
  {
    title: 'CHUYÊN SÂU',
    icon: Database,
    color: 'text-slate-400',
    version: '3',
  },
  { title: 'SÁNG TẠO', icon: Sparkles, color: 'text-slate-400', version: '4' },
];
