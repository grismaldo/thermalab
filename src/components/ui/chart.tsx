import * as React from 'react';
import * as RechartsPrimitive from 'recharts';
import { cn } from '@/lib/utils';

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode;
    color?: string;
  }
>;

const ChartContext = React.createContext<ChartConfig | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error('El gráfico debe usarse dentro de su contenedor.');
  }
  return context;
}

export function ChartContainer({
  id,
  className,
  children,
  config,
}: {
  id?: string;
  className?: string;
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children'];
  config: ChartConfig;
}) {
  const uniqueId = React.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, '')}`;
  const colorVars = Object.entries(config)
    .filter((entry): entry is [string, { label?: React.ReactNode; color: string }] => Boolean(entry[1].color))
    .map(([key, item]) => `--color-${key}: ${item.color};`)
    .join(' ');

  return (
    <ChartContext.Provider value={config}>
      <div
        data-chart={chartId}
        data-slot="chart"
        className={cn(
          'flex w-full justify-center text-xs text-muted-foreground [&_.recharts-cartesian-axis-tick_text]:fill-current [&_.recharts-cartesian-grid_line]:stroke-border',
          className,
        )}
        style={{ ...(colorVars ? ({ cssText: undefined } as React.CSSProperties) : undefined) }}
      >
        <style>{`[data-chart="${chartId}"] { ${colorVars} }`}</style>
        <RechartsPrimitive.ResponsiveContainer width="100%" height="100%">
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

export function ChartTooltip(props: React.ComponentProps<typeof RechartsPrimitive.Tooltip>) {
  return <RechartsPrimitive.Tooltip {...props} />;
}

type TooltipPayload = {
  dataKey?: string | number;
  name?: string;
  value?: string | number;
  color?: string;
  payload?: Record<string, unknown>;
};

export function ChartTooltipContent({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}) {
  const config = useChart();
  if (!active || !payload?.length) return null;

  return (
    <div className="grid min-w-36 gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-md">
      {label ? <p className="font-medium">{label}</p> : null}
      {payload.map((item) => {
        const key = String(item.dataKey ?? item.name ?? '');
        const itemConfig = config[key];
        return (
          <div key={key} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{ background: item.color ?? itemConfig?.color }}
                aria-hidden="true"
              />
              {itemConfig?.label ?? item.name}
            </span>
            <span className="font-mono-num font-medium">{item.value}</span>
          </div>
        );
      })}
    </div>
  );
}
