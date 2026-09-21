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

  const periodRate =
    compounding === "continuous" ? Math.log(1 + rate) : rate;

  const tToX = useCallback(
    (time, width) => (time / Math.max(maxT, 1)) * width,
    [maxT]
  );

  function onPointerDown(event, index) {
    dragIdx.current = index;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (dragIdx.current === null || !trackRef.current || !setCashflows) return;

    const rect = trackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const newTime =
      Math.round((x / rect.width) * Math.max(maxT, 1) * 10) / 10;

    setCashflows((currentCashflows) =>
      currentCashflows.map((cashflow, index) =>
        index === dragIdx.current
          ? { ...cashflow, t: newTime }
          : cashflow
      )
    );
  }

  function onPointerUp() {
    dragIdx.current = null;
  }

  const width = trackRef.current?.clientWidth || 600;

  return (
    <section className="rounded-xl border border-border glass shadow-soft flex flex-col">
      <header className="px-4 py-2.5 border-b border-border">
        <h3 className="text-mono text-[11px] uppercase tracking-wider text-foreground">
          Cash Flow Timeline
        </h3>
        <p className="text-mono text-[10px] text-muted-foreground">
          Drag nodes to shift their timing
        </p>
      </header>

      <div className="relative px-4 pt-8 pb-4 overflow-x-auto">
        <div
          ref={trackRef}
          className="relative h-40 select-none"
          style={{ minWidth: 560 }}
        >
          <div className="absolute left-0 right-0 top-1/2 h-px bg-border" />

          {Array.from(
            { length: Math.min(Math.ceil(maxT) + 1, 21) },
            (_, index) => {
              const x = tToX(index, width);

              return (
                <div
                  key={index}
                  className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
                  style={{ left: x }}
                >
                  <div className="w-px h-24 border-l border-dashed border-border" />
                  <span className="text-mono text-[9px] text-muted-foreground">
                    t{index}
                  </span>
                </div>
              );
            }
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
                onPointerUp={onPointerUp}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none"
                style={{ left: x }}
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3.5 h-3.5 rotate-45 rounded-[3px] border-2 ${
                      isOutflow
                        ? "border-destructive bg-destructive/20"
                        : "border-success bg-success/20"
                    }`}
                  />

                  <div className="mt-2 px-1.5 py-0.5 rounded-md border border-border bg-background text-mono-data text-[9px] whitespace-nowrap">
                    <span
                      className={
                        isOutflow
                          ? "text-destructive"
                          : "text-success"
                      }
                    >
                      {fmtCurrency(cashflow.amount)}
                    </span>
                  </div>

                  <div className="text-mono text-[8px] text-muted-foreground whitespace-nowrap">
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