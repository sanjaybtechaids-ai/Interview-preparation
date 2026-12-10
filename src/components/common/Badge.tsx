import React from 'react';
import { cn } from '../../utils/formatters';

export type BadgeTone = 'slate' | 'indigo' | 'violet' | 'emerald' | 'amber' | 'rose' | 'blue';

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, string> = {
  slate: 'border-slate-200 bg-slate-100/80 text-slate-700',
  indigo: 'border-indigo-200/80 bg-indigo-50 text-indigo-700',
  blue: 'border-blue-200/80 bg-blue-50 text-blue-700',
  violet: 'border-violet-200/80 bg-violet-50 text-violet-700',
  emerald: 'border-emerald-200/80 bg-emerald-50 text-emerald-700',
  amber: 'border-amber-200/80 bg-amber-50 text-amber-800',
  rose: 'border-rose-200/80 bg-rose-50 text-rose-700',
};

export const Badge: React.FC<BadgeProps> = ({ children, tone = 'slate', className }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium',
      TONE_MAP[tone],
      className
    )}
  >
    {children}
  </span>
);
