import { useCallback, useRef, useState } from "react";
import { presentValue, fmtCurrency } from "../lib/finance.js";
import { Popover, PopoverAnchor, PopoverContent } from "./UI/popover.jsx";
import { Button } from "./UI/button.jsx";
import { Input } from "./UI/input.jsx";
import { Label } from "./UI/label.jsx";

export default function CashFlowTimeline({
  cashflows = [],
  setCashflows,
  rate = 0.05,
  compounding = "annual",
  maxT = 20,
}) {
  const trackRef = useRef(null);
  const dragIdx = useRef(null);
  const didDrag = useRef(false);
  const startT = useRef(null);
  const [openIdx, setOpenIdx] = useState(null);
  const [draft, setDraft] = useState({ t: "", amount: "" });
  const [formError, setFormError] = useState("");
  const maxTime = Math.max(Number(maxT) || 0, 1);

  const periodRate = compounding === "continuous" ? Math.log(1 + rate) : rate;

  const percentOf = useCallback(
    (time) => `${Math.min(100, Math.max(0, (time / maxTime) * 100))}%`,
    [maxTime],
  );

  function openEditor(index) {
    if (!setCashflows) return;
    setDraft({ t: cashflows[index].t, amount: cashflows[index].amount });
    setFormError("");
    setOpenIdx(index);
  }

  function onPointerDown(event, index) {
    if (!setCashflows) return;

    dragIdx.current = index;
    startT.current = cashflows[index].t;
    didDrag.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (dragIdx.current === null || !trackRef.current || !setCashflows) return;

    const rect = trackRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;

    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const newTime = Math.round((x / rect.width) * maxTime * 10) / 10;

    if (newTime !== startT.current) {
      didDrag.current = true;
      setOpenIdx(null);
    }

    setCashflows((currentCashflows) =>
      currentCashflows.map((cashflow, index) =>
        index === dragIdx.current ? { ...cashflow, t: newTime } : cashflow,
      ),
    );
  }

  function onPointerUp() {
    const index = dragIdx.current;
    dragIdx.current = null;
    if (index !== null && !didDrag.current) openEditor(index);
  }

  function stopDragging() {
    dragIdx.current = null;
  }

  function handleSave(event) {
    event.preventDefault();
    if (!setCashflows) return;

    const t = Number(draft.t);
    const amount = Number(draft.amount);
    if (
      String(draft.t).trim() === "" ||
      String(draft.amount).trim() === "" ||
      !Number.isFinite(t) ||
      t < 0 ||
      !Number.isFinite(amount)
    ) {
      setFormError("Enter a time of 0 or more and an amount.");
      return;
    }

    setCashflows((current) =>
      current.map((item, i) => (i === openIdx ? { ...item, t, amount } : item)),
    );
    setOpenIdx(null);
  }

  function handleDelete() {
    if (!setCashflows || cashflows.length <= 1) return;
    setCashflows((current) => current.filter((_, i) => i !== openIdx));
    setOpenIdx(null);
  }

  return (
    <section className="cft" aria-labelledby="cft-title">
      <header className="cft__header">
        <div className="cft__axis" aria-hidden="true" />
        <h2 id="cft-title" className="cft__title">
          Cash Flow Timeline
        </h2>
        <p className="cft__subtitle">
          Drag nodes to shift t · click a node to edit · rate r ={" "}
          {(rate * 100).toFixed(2)}%
        </p>
      </header>

      <div className="cft__body">
        <div ref={trackRef} className="cft__track">
          <div className="cft__axis" />

          {Array.from(
            { length: Math.min(Math.ceil(maxTime) + 1, 21) },
            (_, index) => (
              <div
                key={index}
                className="cft__tick"
                aria-hidden="true"
                style={{ left: percentOf(index) }}
              >
                <div className="cft__tick-line" />
                <span className="cft__tick-label">t{index}</span>
              </div>
            ),
          )}

          {cashflows.map((cashflow, index) => {
            const isOutflow = cashflow.amount < 0;
            const pv =
              compounding === "continuous"
                ? cashflow.amount * Math.exp(-periodRate * cashflow.t)
                : presentValue(cashflow.amount, periodRate, cashflow.t);

            return (
              <Popover
                key={cashflow.id ?? index}
                open={openIdx === index}
                onOpenChange={(next) => !next && setOpenIdx(null)}
              >
                <PopoverAnchor asChild>
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Edit cash flow at t ${cashflow.t}, ${fmtCurrency(cashflow.amount)}`}
                    onPointerDown={(event) => onPointerDown(event, index)}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={stopDragging}
                    onLostPointerCapture={stopDragging}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openEditor(index);
                      }
                    }}
                    className="cft__node"
                    style={{ left: percentOf(cashflow.t) }}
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

                      {setCashflows && (
                        <span className="cft__edit-hint" aria-hidden="true">
                          Click to edit
                        </span>
                      )}
                    </div>
                  </div>
                </PopoverAnchor>

                <PopoverContent
                  align="center"
                  side="bottom"
                  collisionPadding={8}
                  className="cf-edit"
                >
                  <form onSubmit={handleSave} className="cf-edit__form">
                    <div className="cf-edit__field">
                      <Label htmlFor={`cf-t-${index}`}>Time (t)</Label>
                      <Input
                        id={`cf-t-${index}`}
                        type="number"
                        min="0"
                        step="any"
                        value={draft.t}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, t: e.target.value }))
                        }
                      />
                    </div>

                    <div className="cf-edit__field">
                      <Label htmlFor={`cf-amount-${index}`}>Amount</Label>
                      <Input
                        id={`cf-amount-${index}`}
                        type="number"
                        step="any"
                        value={draft.amount}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, amount: e.target.value }))
                        }
                      />
                    </div>

                    {formError && (
                      <p className="cf-edit__error" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="cf-edit__actions">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleDelete}
                      >
                        Delete
                      </Button>
                      <Button type="submit">Save</Button>
                    </div>
                  </form>
                </PopoverContent>
              </Popover>
            );
          })}
        </div>
      </div>

      <footer className="cft__footer">
        <div className="cft__legend">
          <span className="cft__legend-item">
            <span className="cft__swatch cft__swatch--in" aria-hidden="true" />
            Inflow +FWD
          </span>
          <span className="cft__legend-item">
            <span className="cft__swatch cft__swatch--out" aria-hidden="true" />
            Outflow -BWD
          </span>
        </div>
        <span className="cft__range">t₀ → t_{Math.ceil(maxTime)}</span>
      </footer>
    </section>
  );
}
