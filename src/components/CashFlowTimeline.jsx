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
    <section className="cft">
      <header className="cft__header">
        <span className="cft__pipe" />
        <h3 className="cft__title">Cash Flow Timeline</h3>
        <p className="cft__subtitle">
          Drag nodes to shift t · rate r = {(rate * 100).toFixed(2)}%
        </p>
      </header>

      <div className="cft__body">
        <div ref={trackRef} className="cft__track" style={{ minWidth: 560 }}>
          <div className="cft__axis" />

          {Array.from(
            { length: Math.min(Math.ceil(maxTime) + 1, 21) },
            (_, index) => {
              const x = tToX(index, width);

              return (
                <div key={index} className="cft__tick" style={{ left: x }}>
                  <div className="cft__tick-line" />
                  <span className="cft__tick-label">t{index}</span>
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
                className="cft__node"
                style={{ left: x }}
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`cft__diamond ${
                      isOutflow ? "cft__diamond--out" : "cft__diamond--in"
                    }`}
                  />

                  <div
                    className={`cft__amount ${
                      isOutflow ? "cft__amount--out" : "cft__amount--in"
                    }`}
                  >
                    {fmtCurrency(cashflow.amount)}
                  </div>

                  <div className="cft__pv">PV {fmtCurrency(pv)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <footer className="cft__footer">
        <div className="cft__legend">
          <span className="cft__legend-item">
            <span className="cft__swatch cft__swatch--in" />
            Inflow +FWD
          </span>
          <span className="cft__legend-item">
            <span className="cft__swatch cft__swatch--out" />
            Outflow -BWD
          </span>
        </div>
        <span className="cft__range">t₀ → t_{Math.ceil(maxTime)}</span>
      </footer>
    </section>
  );
}
