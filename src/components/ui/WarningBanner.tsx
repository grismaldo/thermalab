import { AlertTriangle, Info } from 'lucide-react';

interface WarningBannerProps {
  message: string | null;
  tone?: 'warn' | 'info';
}

export function WarningBanner({ message, tone = 'warn' }: WarningBannerProps) {
  if (!message) return null;

  const Icon = tone === 'info' ? Info : AlertTriangle;
  const classes =
    tone === 'info'
      ? 'border-thermal-cold/40 bg-thermal-cold/10 text-foreground'
      : 'border-destructive/40 bg-destructive/10 text-foreground';

  return (
    <p role="status" className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-sm leading-relaxed ${classes}`}>
      <Icon size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}
