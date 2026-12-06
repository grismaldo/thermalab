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

  const config: ChartConfig = {
    [dataKey]: { label: name, color },
  };

  return (
    <ChartContainer config={config} className="h-72">
      <BarChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 8 }} accessibilityLayer>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} interval={0} angle={-18} height={56} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={52} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey={dataKey} name={name} fill={`var(--color-${dataKey})`} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
