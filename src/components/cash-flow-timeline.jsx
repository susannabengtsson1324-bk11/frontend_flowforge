import { useCallback, useId, useRef, useState } from "react";
import { amountToInput, parseAmount } from "../lib/currency-formatter.js";
import { discountFactor, fmtCurrency, fmtPct } from "../lib/finance.js";
import { Popover, PopoverAnchor, PopoverContent } from "./ui/popover.jsx";
import { Button } from "./ui/button.jsx";
import { FieldHint, fillIn, FloatingField } from "./ui/form.jsx";
import { Input } from "./ui/input.jsx";

const NUMBER_WORDS = {
  en: [
    "No",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
  ],
  sv: [
    "Inga",
    "Ett",
    "Två",
    "Tre",
    "Fyra",
    "Fem",
    "Sex",
    "Sju",
    "Åtta",
    "Nio",
    "Tio",
    "Elva",
    "Tolv",
  ],
};

// Small numbers as words ("Three"); larger ones stay as digits ("15").
// Top level, so TEXT below can use it.
function countWord(count, language) {
  const words = NUMBER_WORDS[language] ?? NUMBER_WORDS.en;
  return count < words.length ? words[count] : String(count);
}

const TEXT = {
  en: {
    title: "Cash-flow timeline",
    hint: "Drag a node to move it in time · click a node to edit · rate r =",
    clickToEdit: "Click to edit",
    editLabel: (t, amount) => `Edit cash flow at t ${t}, ${amount}`,
    time: "Time (t)",
    aTime: "a year",
    anAmount: "an amount",
    timeHint: "Years from today. 0 is today.",
    amountHint: "Minus for money out, e.g. -2.5k",
    amount: "Amount",
    error: "Enter a time of 0 or more and an amount.",
    delete: "Delete",
    save: "Save",
    pv: "PV",
    figure: "Figure.",
    inflow: "Inflow (+)",
    outflow: "Outflow (−)",
    caption: (count, end, rate, largest) =>
      (largest
        ? `The largest inflow, ${largest.amount} in year ${largest.t}, is worth only ${largest.pv} today. `
        : "") +
      `${countWord(count, "en")} ${count === 1 ? "cash flow" : "cash flows"} ` +
      `from year 0 to year ${end}, discounted at r = ${rate}. ` +
      "Each node shows the amount and what it is worth today (PV).",
  },
  sv: {
    title: "Kassaflödestidslinje",
    hint: "Dra en nod för att flytta den i tid · klicka på en nod för att redigera · ränta r =",
    clickToEdit: "Klicka för att redigera",
    editLabel: (t, amount) => `Redigera kassaflöde vid t ${t}, ${amount}`,
    time: "Tid (t)",
    aTime: "ett år",
    anAmount: "ett belopp",
    timeHint: "År från i dag. 0 är i dag.",
    amountHint: "Minus för pengar ut, t.ex. -2,5k",
    amount: "Belopp",
    error: "Ange en tid på 0 eller mer och ett belopp.",
    delete: "Ta bort",
    save: "Spara",
    pv: "NV",
    figure: "Figur.",
    inflow: "Inbetalning (+)",
    outflow: "Utbetalning (−)",
    caption: (count, end, rate, largest) =>
      (largest
        ? `Det största inflödet, ${largest.amount} år ${largest.t}, är bara värt ${largest.pv} i dag. `
        : "") +
      `${countWord(count, "sv")} ${count === 1 ? "kassaflöde" : "kassaflöden"} ` +
      `från år 0 till år ${end}, diskonterade med r = ${rate}. ` +
      "Varje nod visar beloppet och vad det är värt i dag (NV).",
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
  // The button stays off until both fields have been filled in.
  const isFilled = String(draft.t).trim() && String(draft.amount).trim();
  const maxTime = Math.max(Number(maxT) || 0, 1);
  const endYear = Math.ceil(maxTime);

  const discounting = { compounding, frequency };

  const largestFlow = cashflows.reduce(
    (best, flow) => (flow.amount > (best?.amount ?? 0) ? flow : best),
    null,
  );
  const largest = largestFlow && {
    amount: fmtCurrency(largestFlow.amount),
    t: largestFlow.t,
    pv: fmtCurrency(
      largestFlow.amount * discountFactor(rate, largestFlow.t, discounting),
    ),
  };

  // Position on the track as a number from 0 to 100.
  const positionOf = useCallback(
    (time) => Math.min(100, Math.max(0, (time / maxTime) * 100)),
    [maxTime],
  );

  function openEditor(index) {
    if (!setCashflows) return;
    setDraft({
      t: cashflows[index].t,
      amount: amountToInput(cashflows[index].amount, language),
    });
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
    const amount = parseAmount(draft.amount, language);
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
        <span className="cash-flow-timeline__pipe" aria-hidden="true" />
        <h4 id={titleId} className="cash-flow-timeline__title">
          {text.title}
        </h4>
        <p className="cash-flow-timeline__subtitle">
          {text.hint} {fmtPct(rate, 2)}
        </p>
      </header>

      <figure className="cash-flow-timeline__figure">
        <div className="cash-flow-timeline__body">
          <div ref={trackRef} className="cash-flow-timeline__track">
            <div className="cash-flow-timeline__axis" aria-hidden="true" />

            {Array.from({ length: Math.min(endYear + 1, 21) }, (_, index) => (
              <div
                key={index}
                className={`cash-flow-timeline__tick${
                  index % 2 === 1 ? " cash-flow-timeline__tick--minor" : ""
                }`}
                aria-hidden="true"
                style={{ left: `${positionOf(index)}%` }}
              >
                <div className="cash-flow-timeline__tick-line" />
                <span className="cash-flow-timeline__tick-label">
                  t<sub>{index}</sub>
                </span>
              </div>
            ))}

            {cashflows.map((cashflow, index) => {
              const isOutflow = cashflow.amount < 0;
              const pv =
                cashflow.amount * discountFactor(rate, cashflow.t, discounting);
              const position = positionOf(cashflow.t);

              // Nodes near either end anchor their labels inward, so the
              // labels never stick out of the card.
              const edgeClass =
                position < 12
                  ? " cash-flow-timeline__node--start"
                  : position > 88
                    ? " cash-flow-timeline__node--end"
                    : "";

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
                      className={`cash-flow-timeline__node${edgeClass}`}
                      style={{ left: `${position}%` }}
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
                          {text.pv} {fmtCurrency(pv)}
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
                    <form
                      onSubmit={handleSave}
                      className="cash-flow-edit__form"
                    >
                      <div className="cash-flow-edit__field hint-field">
                        <FloatingField
                          label={text.time}
                          htmlFor={`cash-flow-t-${index}`}
                        >
                          <Input
                            id={`cash-flow-t-${index}`}
                            placeholder={fillIn(text.aTime, language)}
                            type="number"
                            min="0"
                            step="any"
                            value={draft.t}
                            onChange={(e) =>
                              setDraft((d) => ({ ...d, t: e.target.value }))
                            }
                            aria-describedby={`cash-flow-t-${index}-hint`}
                          />
                        </FloatingField>
                        <FieldHint id={`cash-flow-t-${index}-hint`}>
                          {text.timeHint}
                        </FieldHint>
                      </div>

                      <div className="cash-flow-edit__field hint-field">
                        <FloatingField
                          label={text.amount}
                          htmlFor={`cash-flow-amount-${index}`}
                        >
                          <Input
                            id={`cash-flow-amount-${index}`}
                            placeholder={fillIn(text.anAmount, language)}
                            type="text"
                            autoComplete="off"
                            value={draft.amount}
                            onChange={(e) =>
                              setDraft((d) => ({
                                ...d,
                                amount: e.target.value,
                              }))
                            }
                            aria-describedby={`cash-flow-amount-${index}-hint`}
                          />
                        </FloatingField>
                        <FieldHint id={`cash-flow-amount-${index}-hint`}>
                          {text.amountHint}
                        </FieldHint>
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
                        <Button type="submit" disabled={!isFilled}>
                          {text.save}
                        </Button>
                      </div>
                    </form>
                  </PopoverContent>
                </Popover>
              );
            })}
          </div>
        </div>

        <figcaption className="cash-flow-timeline__caption">
          <div className="cash-flow-timeline__key">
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
            <span className="cash-flow-timeline__range" aria-hidden="true">
              t<sub>0</sub> → t<sub>{endYear}</sub>
            </span>
          </div>

          <p className="chart-caption">
            <span className="chart-caption__label">{text.figure}</span>{" "}
            {text.caption(cashflows.length, endYear, fmtPct(rate, 2), largest)}
          </p>
        </figcaption>
      </figure>
    </section>
  );
}
