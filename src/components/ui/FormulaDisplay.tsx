import { CircleHelp } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';

interface FormulaDisplayProps {
  title: string;
  formula: string;
  substituted: string;
  note?: string;
}

export function FormulaDisplay({ title, formula, substituted, note }: FormulaDisplayProps) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-4">
      <div className="flex items-center gap-2">
        <p className="text-sm font-semibold">{title}</p>
        {note ? (
          <Tooltip>
            <TooltipTrigger aria-label={`Explicar ${title}`} className="size-8 min-h-8 px-0">
              <CircleHelp size={15} aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent>{note}</TooltipContent>
          </Tooltip>
        ) : null}
      </div>
      <p className="font-mono-num mt-3 overflow-x-auto rounded-lg bg-background px-3 py-2.5 text-sm leading-relaxed">
        {formula}
      </p>
      <p className="font-mono-num mt-2 overflow-x-auto rounded-lg bg-background px-3 py-2.5 text-sm leading-relaxed text-thermal-warm">
        {substituted}
      </p>
      {note ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note}</p> : null}
    </div>
  );
}
