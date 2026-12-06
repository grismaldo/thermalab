import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

export function Card({ children, className = '', title, subtitle }: CardProps) {
  return (
    <section className={cn('lab-surface p-4 md:p-5', className)}>
      {(title || subtitle) && (
        <header className="mb-4 border-b border-border pb-4">
          {title ? <h2 className="text-lg font-semibold tracking-tight">{title}</h2> : null}
          {subtitle ? <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{subtitle}</p> : null}
        </header>
      )}
      {children}
    </section>
  );
}
