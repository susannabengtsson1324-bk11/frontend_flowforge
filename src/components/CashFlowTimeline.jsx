import { useCallback, useRef } from "react";
import { presentValue, fmtCurrency } from "../lib/finance.js";

export default function CashFlowTimeline({
  cashflows = [],
  setCashflows,
  rate = 0.05,
  compounding = "annual",
  maxT = 20,
}) {
  const trackRef = useRef(null);
  const dragIdx = useRef(null);
  const maxTime = Math.max(Number(maxT) || 0, 1);

  const periodRate = compounding === "continuous" ? Math.log(1 + rate) : rate;

  const tToX = useCallback(
    (time, width) => (time / maxTime) * width,
    [maxTime],
  );

  function onPointerDown(event, index) {
    if (!setCashflows) return;

    dragIdx.current = index;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (dragIdx.current === null || !trackRef.current || !setCashflows) return;

    const rect = trackRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;

    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const newTime = Math.round((x / rect.width) * maxTime * 10) / 10;

    setCashflows((currentCashflows) =>
      currentCashflows.map((cashflow, index) =>
        index === dragIdx.current ? { ...cashflow, t: newTime } : cashflow,
      ),
    );
  }

  function stopDragging() {
    dragIdx.current = null;
  }

  const width = trackRef.current?.clientWidth || 600;

  return (
    <section className="flex flex-col rounded-xl border border-border glass shadow-soft">
      <header className="border-b border-border px-4 py-2.5">
        <h3 className="text-mono text-[11px] uppercase tracking-wider text-foreground">
          Cash Flow Timeline
        </h3>
        <p className="text-mono text-[10px] text-muted-foreground">
          Drag nodes to shift their timing
        </p>
      </header>

      <div className="relative overflow-x-auto px-4 pb-4 pt-8">
        <div
          ref={trackRef}
          className="relative h-40 select-none"
          style={{ minWidth: 560 }}
        >
          <div className="absolute left-0 right-0 top-1/2 h-px bg-border" />

          {Array.from(
            { length: Math.min(Math.ceil(maxTime) + 1, 21) },
            (_, index) => {
              const x = tToX(index, width);

              return (
                <div
                  key={index}
                  className="absolute top-1/2 flex -translate-y-1/2 flex-col items-center"
                  style={{ left: x }}
                >
                  <div className="h-24 w-px border-l border-dashed border-border" />
                  <span className="text-mono text-[9px] text-muted-foreground">
                    t{index}
                  </span>
                </div>
              );
            },
          )}

          {cashflows.map((cashflow, index) => {
            const isOutflow = cashflow.amount < 0;
            const x = tToX(cashflow.t, width);
            const pv =
              compounding === "continuous"
                ? cashflow.amount * Math.exp(-periodRate * cashflow.t)
                : presentValue(cashflow.amount, periodRate, cashflow.t);

            return (
              <div
                key={`${cashflow.t}-${index}`}
                onPointerDown={(event) => onPointerDown(event, index)}
                onPointerMove={onPointerMove}
                onPointerUp={stopDragging}
                onPointerCancel={stopDragging}
                onLostPointerCapture={stopDragging}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none"
                style={{ left: x }}
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`h-3.5 w-3.5 rotate-45 rounded-[3px] border-2 ${
                      isOutflow
                        ? "border-destructive bg-destructive/20"
                        : "border-success bg-success/20"
                    }`}
                  />

                  <div className="mt-2 whitespace-nowrap rounded-md border border-border bg-background px-1.5 py-0.5 text-mono-data text-[9px]">
                    <span
                      className={
                        isOutflow ? "text-destructive" : "text-success"
                      }
                    >
                      {fmtCurrency(cashflow.amount)}
                    </span>
                  </div>

                  <div className="whitespace-nowrap text-mono text-[8px] text-muted-foreground">
                    PV {fmtCurrency(pv)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
