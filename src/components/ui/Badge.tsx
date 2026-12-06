import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'cold' | 'warm' | 'rad' | 'neutral';
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
      {children}
    </span>
  );
}
