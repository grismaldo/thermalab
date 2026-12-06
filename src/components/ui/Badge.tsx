import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'cold' | 'warm' | 'rad' | 'neutral';
}

const tones: Record<NonNullable<BadgeProps['tone']>, string> = {
  cold: 'border-thermal-cold/40 bg-thermal-cold/12 text-thermal-cold',
  warm: 'border-thermal-warm/40 bg-thermal-warm/12 text-thermal-warm',
  rad: 'border-thermal-rad/40 bg-thermal-rad/12 text-thermal-rad',
  neutral: 'border-border bg-muted text-foreground',
};

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
