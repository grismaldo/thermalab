interface InsightCardProps {
  title: string;
  value: string;
  unit?: string;
  note: string;
}

export function InsightCard({ title, value, unit, note }: InsightCardProps) {
  return (
    <article className="rounded-xl border border-border bg-muted/40 p-4">
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
      <p className="font-mono-num mt-2 text-xl font-semibold">
        {value}
        {unit ? <span className="ml-1.5 text-sm font-medium text-muted-foreground">{unit}</span> : null}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{note}</p>
    </article>
  );
}
