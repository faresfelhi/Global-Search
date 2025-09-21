import * as React from "react";
import * as Recharts from "recharts";
import { cn } from "@/lib/utils";

const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactElement | string;
    icon?: React.ComponentType;
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<keyof typeof THEMES, string> });
};

type ChartContextProps = { config: ChartConfig };
const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) throw new Error("useChart must be used within <ChartContainer />");
  return context;
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    config: ChartConfig;
    children: React.ReactElement;
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn("flex aspect-video justify-center text-xs", className)}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <Recharts.ResponsiveContainer>{children}</Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = "Chart";

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(([_, c]) => c.color || c.theme);
  if (!colorConfig.length) return null;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color = itemConfig.theme?.[theme as keyof typeof itemConfig.theme] || itemConfig.color;
    return color ? `  --color-${key}: ${color};` : "";
  })
  .join("\n")}
}`,
          )
          .join("\n"),
      }}
    />
  );
};

type TooltipPayload = {
  payload?: { value?: number; name?: string; dataKey?: string; fill?: string }[];
  active?: boolean;
};

const ChartTooltipContent = React.forwardRef<HTMLDivElement, TooltipPayload & { hideLabel?: boolean; hideIndicator?: boolean; nameKey?: string }>(
  ({ active, payload, hideLabel = false, hideIndicator = false, nameKey }, ref) => {
    const { config } = useChart();

    if (!active || !payload || payload.length === 0) return null;

    return (
      <div ref={ref} className={cn("bg-white border p-2 text-xs rounded shadow")}>
        {payload.map((item, index) => {
          const key = `${nameKey || item.name || item.dataKey || "value"}`;
          const itemConfig = config[key];
          const indicatorColor = item.fill;

          return (
            <div key={index} className="flex items-center gap-2">
              {!hideIndicator && <div style={{ backgroundColor: indicatorColor }} className="w-2 h-2 rounded" />}
              <span>{itemConfig?.label || item.name}</span>
              <span>{item.value}</span>
            </div>
          );
        })}
      </div>
    );
  },
);
ChartTooltipContent.displayName = "ChartTooltip";

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  { payload?: Recharts.LegendPayload[]; hideIcon?: boolean; nameKey?: string }
>(({ payload, hideIcon = false, nameKey }, ref) => {
  const { config } = useChart();
  if (!payload || !payload.length) return null;

  return (
    <div ref={ref} className="flex gap-4">
      {payload.map((item) => {
        const key = `${nameKey || item.dataKey || "value"}`;
        const itemConfig = config[key];
        return (
          <div key={item.value} className="flex items-center gap-1">
            {!hideIcon && itemConfig?.icon ? <itemConfig.icon /> : <div style={{ backgroundColor: item.color }} className="w-2 h-2 rounded" />}
            {itemConfig?.label}
          </div>
        );
      })}
    </div>
  );
});
ChartLegendContent.displayName = "ChartLegend";

export { ChartContainer, ChartTooltipContent, ChartLegendContent, ChartStyle, ChartContext };