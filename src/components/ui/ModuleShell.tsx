import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@ui-sdk/react/button';
import { Badge } from './Badge';

interface PracticeAction {
  label: string;
  onClick: () => void;
  icon: ReactNode;
  tone?: 'warm' | 'cold' | 'rad';
}

interface ModuleShellProps {
  badge: string;
  badgeTone: 'warm' | 'cold' | 'rad' | 'neutral';
  title: string;
  description: string;
  practices: PracticeAction[];
  children: ReactNode;
}

export function ModuleShell({ badge, badgeTone, title, description, practices, children }: ModuleShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="space-y-5"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <Badge tone={badgeTone}>{badge}</Badge>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {practices.map((practice) => (
            <Button key={practice.label} type="button" onClick={practice.onClick}>
              {practice.icon}
              {practice.label}
            </Button>
          ))}
        </div>
      </div>
      {children}
    </motion.div>
  );
}
