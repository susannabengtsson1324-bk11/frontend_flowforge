import { createContext, forwardRef, useContext, useId, useMemo } from "react";
import * as Recharts from "recharts";

const ChartContext = createContext(null);

function useChart() {
  const context = useContext(ChartContext);
  if (!context) {
    throw new Error("Chart components must be used inside <ChartContainer>.");
  }
  return context;
}

const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

const ChartContainer = forwardRef(function ChartContainer(
  { id, className, children, config = {}, style, ...props },
  ref,
) {
  const generatedId = useId();
  const chartId = `chart-${id || generatedId.replace(/:/g, "")}`;

  const colorVariables = Object.fromEntries(
    Object.entries(config)
      .filter(([, item]) => item?.color || item?.theme)
      .map(([key, item]) => [
        `--color-${key}`,
        item.color || item.theme?.dark || item.theme?.light,
      ]),
  );

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        ref={ref}
        data-chart={chartId}
        className={joinClasses("flowforge-chart", className)}
        style={{ ...colorVariables, ...style }}
        {...props}
      >
        <Recharts.ResponsiveContainer width="100%" height="100%">
          {children}
        </Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = "ChartContainer";

const ChartTooltip = Recharts.Tooltip;

const ChartTooltipContent = forwardRef(function ChartTooltipContent(
  {
    active,
    payload,
    className,
    hideLabel = false,
    hideIndicator = false,
    indicator = "dot",
    label,
    labelFormatter,
    formatter,
    color,
    nameKey,
    labelKey,
  },
  ref,
) {
  const { config } = useChart();

  const tooltipLabel = useMemo(() => {
    if (hideLabel || !payload?.length) return null;

    const firstItem = payload[0];
    const key = String(
      labelKey || firstItem.dataKey || firstItem.name || "value",
    );
    const itemConfig = config[key];
    const text =
      typeof label === "string"
        ? config[label]?.label || label
        : itemConfig?.label || firstItem.name;

    return labelFormatter ? labelFormatter(text, payload) : text;
  }, [config, hideLabel, label, labelFormatter, labelKey, payload]);

  if (!active || !payload?.length) return null;

  return (
    <div
      ref={ref}
      className={joinClasses("flowforge-chart__tooltip", className)}
    >
      {tooltipLabel && (
        <div className="flowforge-chart__tooltip-title">{tooltipLabel}</div>
      )}

      {payload.map((item, index) => {
        const key = String(nameKey || item.name || item.dataKey || "value");
        const itemConfig = config[key];
        const itemColor = color || item.payload?.fill || item.color;
        const value = item.value;

        return (
          <div
            className="flowforge-chart__tooltip-row"
            key={`${item.dataKey || item.name || "value"}-${index}`}
          >
            {!hideIndicator &&
              (itemConfig?.icon ? (
                <itemConfig.icon />
              ) : (
                <span
                  className={`flowforge-chart__indicator flowforge-chart__indicator--${indicator}`}
                  style={{ "--indicator-color": itemColor }}
                  aria-hidden="true"
                />
              ))}

            {formatter ? (
              formatter(value, item.name, item, index, item.payload)
            ) : (
              <>
                <span>{itemConfig?.label || item.name}</span>
                {value != null && (
                  <strong>
                    {typeof value === "number"
                      ? value.toLocaleString()
                      : String(value)}
                  </strong>
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
});
ChartTooltipContent.displayName = "ChartTooltipContent";

const ChartLegend = Recharts.Legend;

const ChartLegendContent = forwardRef(function ChartLegendContent(
  { className, payload, hideIcon = false, nameKey },
  ref,
) {
  const { config } = useChart();

  if (!payload?.length) return null;

  return (
    <div
      ref={ref}
      className={joinClasses("flowforge-chart__legend", className)}
    >
      {payload.map((item, index) => {
        const key = String(nameKey || item.dataKey || "value");
        const itemConfig = config[key];

        return (
          <div
            className="flowforge-chart__legend-item"
            key={`${item.value || key}-${index}`}
          >
            {itemConfig?.icon && !hideIcon ? (
              <itemConfig.icon />
            ) : (
              <span
                className="flowforge-chart__legend-marker"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
            )}
            <span>{itemConfig?.label || item.value}</span>
          </div>
        );
      })}
    </div>
  );
});
ChartLegendContent.displayName = "ChartLegendContent";

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
};
