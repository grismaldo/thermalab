import type { ReactNode } from 'react';

interface ResultCardProps {
  label: string;
  value: string;
  unit?: string;
  interpretation: ReactNode;
  tone?: 'cold' | 'warm' | 'rad';
}

export function ResultCard({ label, value, unit, interpretation }: ResultCardProps) {
  return (
    <article className="rounded-xl border border-border bg-card p-4">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <div className="mt-2 flex items-end gap-2">
        <strong className="font-mono-num text-3xl font-semibold tracking-tight">{value}</strong>
        {unit ? <span className="pb-1 text-sm font-medium text-muted-foreground">{unit}</span> : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{interpretation}</p>
    </article>
  );
}
