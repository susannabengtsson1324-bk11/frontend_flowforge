import { useCallback, useId, useRef, useState } from "react";
import { discountFactor, fmtCurrency } from "../lib/finance.js";
import { Popover, PopoverAnchor, PopoverContent } from "./UI/popover.jsx";
import { Button } from "./UI/button.jsx";
import { Input } from "./UI/input.jsx";
import { Label } from "./UI/label.jsx";

const TEXT = {
  en: {
    title: "Cash Flow Timeline",
    hint: "Drag nodes to shift t · click a node to edit · rate r =",
    clickToEdit: "Click to edit",
    editLabel: (t, amount) => `Edit cash flow at t ${t}, ${amount}`,
    time: "Time (t)",
    amount: "Amount",
    error: "Enter a time of 0 or more and an amount.",
    delete: "Delete",
    save: "Save",
    inflow: "Inflow +FWD",
    outflow: "Outflow -BWD",
  },
  sv: {
    title: "Kassaflödestidslinje",
    hint: "Dra noderna för att flytta t · klicka på en nod för att redigera · ränta r =",
    clickToEdit: "Klicka för att redigera",
    editLabel: (t, amount) => `Redigera kassaflöde vid t ${t}, ${amount}`,
    time: "Tid (t)",
    amount: "Belopp",
    error: "Ange en tid på 0 eller mer och ett belopp.",
    delete: "Ta bort",
    save: "Spara",
    inflow: "Inbetalning +FWD",
    outflow: "Utbetalning -BWD",
  },
};

export default function CashFlowTimeline({
  cashflows = [],
  setCashflows,
  rate = 0.05,
  compounding = "discrete",
  frequency = 1,
  maxT = 20,
  language = "en",
}) {
  const text = TEXT[language] ?? TEXT.en;
  const titleId = useId();
  const trackRef = useRef(null);
  const dragIdx = useRef(null);
  const didDrag = useRef(false);
  const startT = useRef(null);
  const [openIdx, setOpenIdx] = useState(null);
  const [draft, setDraft] = useState({ t: "", amount: "" });
  const [formError, setFormError] = useState("");
  const maxTime = Math.max(Number(maxT) || 0, 1);

  // The same discounting as the hero header, the table and the export.
  const discounting = { compounding, frequency };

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
      setFormError(text.error);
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
    <section className="cash-flow-timeline" aria-labelledby={titleId}>
      <header className="cash-flow-timeline__header">
        <div className="cash-flow-timeline__axis" aria-hidden="true" />
        <h2 id={titleId} className="cash-flow-timeline__title">
          {text.title}
        </h2>
        <p className="cash-flow-timeline__subtitle">
          {text.hint} {(rate * 100).toFixed(2)}%
        </p>
      </header>

      <div className="cash-flow-timeline__body">
        <div ref={trackRef} className="cash-flow-timeline__track">
          <div className="cash-flow-timeline__axis" />

          {Array.from(
            { length: Math.min(Math.ceil(maxTime) + 1, 21) },
            (_, index) => (
              <div
                key={index}
                className="cash-flow-timeline__tick"
                aria-hidden="true"
                style={{ left: percentOf(index) }}
              >
                <div className="cash-flow-timeline__tick-line" />
                <span className="cash-flow-timeline__tick-label">t{index}</span>
              </div>
            ),
          )}

          {cashflows.map((cashflow, index) => {
            const isOutflow = cashflow.amount < 0;
            const pv =
              cashflow.amount * discountFactor(rate, cashflow.t, discounting);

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
                    aria-label={text.editLabel(
                      cashflow.t,
                      fmtCurrency(cashflow.amount),
                    )}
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
                    className="cash-flow-timeline__node"
                    style={{ left: percentOf(cashflow.t) }}
                  >
                    <div className="cash-flow-timeline__node-body">
                      <div
                        className={`cash-flow-timeline__diamond ${
                          isOutflow
                            ? "cash-flow-timeline__diamond--out"
                            : "cash-flow-timeline__diamond--in"
                        }`}
                      />

                      <div
                        className={`cash-flow-timeline__amount ${
                          isOutflow
                            ? "cash-flow-timeline__amount--out"
                            : "cash-flow-timeline__amount--in"
                        }`}
                      >
                        {fmtCurrency(cashflow.amount)}
                      </div>

                      <div className="cash-flow-timeline__pv">
                        PV {fmtCurrency(pv)}
                      </div>

                      {setCashflows && (
                        <span
                          className="cash-flow-timeline__edit-hint"
                          aria-hidden="true"
                        >
                          {text.clickToEdit}
                        </span>
                      )}
                    </div>
                  </div>
                </PopoverAnchor>

                <PopoverContent
                  align="center"
                  side="bottom"
                  collisionPadding={8}
                  className="cash-flow-edit"
                >
                  <form onSubmit={handleSave} className="cash-flow-edit__form">
                    <div className="cash-flow-edit__field">
                      <Label htmlFor={`cash-flow-t-${index}`}>
                        {text.time}
                      </Label>
                      <Input
                        id={`cash-flow-t-${index}`}
                        type="number"
                        min="0"
                        step="any"
                        value={draft.t}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, t: e.target.value }))
                        }
                      />
                    </div>

                    <div className="cash-flow-edit__field">
                      <Label htmlFor={`cash-flow-amount-${index}`}>
                        {text.amount}
                      </Label>
                      <Input
                        id={`cash-flow-amount-${index}`}
                        type="number"
                        step="any"
                        value={draft.amount}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, amount: e.target.value }))
                        }
                      />
                    </div>

                    {formError && (
                      <p className="cash-flow-edit__error" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="cash-flow-edit__actions">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleDelete}
                      >
                        {text.delete}
                      </Button>
                      <Button type="submit">{text.save}</Button>
                    </div>
                  </form>
                </PopoverContent>
              </Popover>
            );
          })}
        </div>
      </div>

      <footer className="cash-flow-timeline__footer">
        <div className="cash-flow-timeline__legend">
          <span className="cash-flow-timeline__legend-item">
            <span
              className="cash-flow-timeline__swatch cash-flow-timeline__swatch--in"
              aria-hidden="true"
            />
            {text.inflow}
          </span>
          <span className="cash-flow-timeline__legend-item">
            <span
              className="cash-flow-timeline__swatch cash-flow-timeline__swatch--out"
              aria-hidden="true"
            />
            {text.outflow}
          </span>
        </div>
        <span className="cash-flow-timeline__range">
          t₀ → t_{Math.ceil(maxTime)}
        </span>
      </footer>
    </section>
  );
}
