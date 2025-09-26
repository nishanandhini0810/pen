import type { LucideIcon } from 'lucide-react';

export type Tool = {
  name: string;
  description: string;
  category: 'Marketing' | 'Operations' | 'Finance' | 'Design' | 'Development';
  url: string;
  icon: LucideIcon;
};
