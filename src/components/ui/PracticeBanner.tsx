interface PracticeBannerProps {
  name: string;
  objective: string;
}

export function PracticeBanner({ name, objective }: PracticeBannerProps) {
  return (
    <div className="rounded-xl border border-border border-l-4 border-l-primary bg-card px-4 py-3">
      <p className="text-sm font-semibold">{name}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{objective}</p>
    </div>
  );
}
