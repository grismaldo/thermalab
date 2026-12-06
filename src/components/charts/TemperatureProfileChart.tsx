import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import type { ChartPoint } from '../../types';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '../ui/chart';

interface Series {
  dataKey: string;
  name: string;
  color?: string;
}

interface TemperatureProfileChartProps {
  data: ChartPoint[];
  series: Series[];
  xLabel: string;
  yLabel: string;
  emptyMessage?: string;
}

const FALLBACK = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];

export function TemperatureProfileChart({
  data,
  series,
  xLabel,
  yLabel,
  emptyMessage = 'Revisa los valores ingresados para ver el gráfico.',
}: TemperatureProfileChartProps) {
  if (!data.length) {
    return (
      <div className="grid h-72 w-full place-items-center rounded-xl border border-dashed border-border px-6 text-center">
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  const config = series.reduce<ChartConfig>((current, item, index) => {
    current[item.dataKey] = {
      label: `${item.name} (${yLabel})`,
      color: item.color ?? FALLBACK[index % FALLBACK.length],
    };
    return current;
  }, {});

  return (
    <figure className="space-y-2">
      <ChartContainer config={config} className="aspect-auto h-72 w-full">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={28} />
          <YAxis tickLine={false} axisLine={false} width={48} tickMargin={4} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
          {series.length > 1 ? <ChartLegend content={<ChartLegendContent />} /> : null}
          {series.map((item) => (
            <Area
              key={item.dataKey}
              dataKey={item.dataKey}
              type="linear"
              fill={`var(--color-${item.dataKey})`}
              fillOpacity={0.28}
              stroke={`var(--color-${item.dataKey})`}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      </ChartContainer>
      <figcaption className="text-xs text-muted-foreground">
        {xLabel} · {yLabel}. El trazo une los valores calculados, sin suavizado.
      </figcaption>
    </figure>
  );
}
