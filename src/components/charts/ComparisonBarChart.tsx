import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import type { ChartPoint } from '../../types';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../ui/chart';

interface ComparisonBarChartProps {
  data: ChartPoint[];
  dataKey: string;
  name: string;
  color?: string;
  emptyMessage?: string;
}

export function ComparisonBarChart({
  data,
  dataKey,
  name,
  color = 'var(--chart-1)',
  emptyMessage = 'Revisa los valores ingresados para ver la comparación.',
}: ComparisonBarChartProps) {
  if (!data.length) {
    return (
      <div className="grid h-72 w-full place-items-center rounded-xl border border-dashed border-border px-6 text-center">
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  const config = {
    [dataKey]: { label: name, color },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={config} className="aspect-auto h-72 w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} interval={0} />
        <YAxis tickLine={false} axisLine={false} width={56} tickMargin={4} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey={dataKey} fill={`var(--color-${dataKey})`} radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
