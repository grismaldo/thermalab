import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import type { ChartPoint } from '../../types';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../ui/chart';

interface Series {
  dataKey: string;
  name: string;
  color: string;
}

interface TemperatureProfileChartProps {
  data: ChartPoint[];
  series: Series[];
  xLabel: string;
  yLabel: string;
  emptyMessage?: string;
}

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

  const config = series.reduce<ChartConfig>((current, item) => {
    current[item.dataKey] = { label: item.name, color: item.color };
    return current;
  }, {});

  return (
    <figure className="space-y-2">
      <ChartContainer config={config} className="h-72">
        <LineChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 4 }} accessibilityLayer>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} />
          <YAxis tickLine={false} axisLine={false} width={52} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {series.map((item) => (
            <Line
              key={item.dataKey}
              type="monotone"
              dataKey={item.dataKey}
              name={item.name}
              stroke={`var(--color-${item.dataKey})`}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </LineChart>
      </ChartContainer>
      <figcaption className="text-xs text-muted-foreground">
        {xLabel} · {yLabel}
      </figcaption>
    </figure>
  );
}
