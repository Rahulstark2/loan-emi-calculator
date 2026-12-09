import { createContext, useContext, useId } from 'react';
import type { CSSProperties, ComponentProps, ReactNode } from 'react';
import { ResponsiveContainer, Tooltip } from 'recharts';

export type ChartConfig = Record<
  string,
  {
    label?: ReactNode;
    color?: string;
  }
>;

interface ChartContextValue {
  config: ChartConfig;
}

const ChartContext = createContext<ChartContextValue | null>(null);

function useChart(): ChartContextValue {
  const context = useContext(ChartContext);
  if (!context) {
    throw new Error('useChart must be used within a <ChartContainer />');
  }
  return context;
}

interface ChartContainerProps extends ComponentProps<'div'> {
  config: ChartConfig;
  children: ComponentProps<typeof ResponsiveContainer>['children'];
}

export function ChartContainer({
  id,
  className = '',
  children,
  config,
  style,
  ...props
}: ChartContainerProps) {
  const uniqueId = useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, '')}`;

  const colorVars: Record<string, string> = {};
  for (const [key, item] of Object.entries(config)) {
    if (item.color) {
      colorVars[`--color-${key}`] = item.color;
    }
  }

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        style={{ ...colorVars, ...style } as CSSProperties}
        className={`flex justify-center text-xs [&_.recharts-layer]:outline-none [&_.recharts-pie-label-text]:fill-obsidian [&_.recharts-surface]:overflow-visible [&_.recharts-surface]:outline-none [&_.recharts-wrapper]:overflow-visible ${className}`}
        {...props}
      >
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

export const ChartTooltip = Tooltip;

interface TooltipPayloadItem {
  name?: string | number;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
  payload?: Record<string, unknown>;
}

interface ChartTooltipContentProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  hideLabel?: boolean;
  valueFormatter?: (value: number) => string;
}

export function ChartTooltipContent({
  active,
  payload,
  hideLabel = false,
  valueFormatter,
}: ChartTooltipContentProps) {
  const { config } = useChart();

  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="min-w-[140px] rounded-md border border-calc-border bg-paper px-3 py-2 text-xs shadow-md">
      <div className="flex flex-col gap-1.5">
        {payload.map((item, index) => {
          const rawName = String(item.name ?? item.dataKey ?? '');
          const configEntry =
            config[rawName.toLowerCase()] ?? config[rawName];
          const label = hideLabel ? null : (configEntry?.label ?? rawName);
          const numericValue =
            typeof item.value === 'number' ? item.value : Number(item.value);
          const formattedValue =
            Number.isFinite(numericValue) && valueFormatter
              ? valueFormatter(numericValue)
              : String(item.value ?? '');
          const indicatorColor =
            (typeof item.payload?.fill === 'string'
              ? item.payload.fill
              : undefined) ??
            item.color ??
            configEntry?.color ??
            'var(--color-charcoal)';

          return (
            <div
              key={`${rawName}-${index}`}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: indicatorColor }}
                  aria-hidden="true"
                />
                {label ? (
                  <span className="text-slate">{label}</span>
                ) : null}
              </div>
              <span className="font-semibold text-obsidian tabular-nums">
                {formattedValue}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
