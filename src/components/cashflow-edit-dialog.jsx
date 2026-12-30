import { useEffect, useId, useState } from "react";
import { parseAmount } from "../lib/currency-formatter.js";
import { fmtCurrency } from "../lib/finance.js";
import { Button } from "./ui/button.jsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog.jsx";
import { FieldHint, HelpPanel } from "./ui/form.jsx";
import { Input } from "./ui/input.jsx";

const TEXT = {
  en: {
    title: "Edit cash flow",
    description: "Say when the money moves, and how much.",
    yearHint: "0 is today, 5 is in five years.",
    reads: (amount) => `Saved as ${amount}.`,
    amountHint: "Example: -10,000 or 2.5k",
    amountError: "Enter an amount, such as -10,000 or 2.5k.",
    help: "Write the amount your way. These all work:",
    out: "money out",
    in: "money in",
    examples: ["-10,000", "1 200", "2.5k"],
    year: "Year",
    amount: "Amount",
    cancel: "Cancel",
    save: "Save",
  },
  sv: {
    title: "Redigera kassaflöde",
    description: "Ange när pengarna flyttas och hur mycket.",
    yearHint: "0 är idag, 5 är om fem år.",
    reads: (amount) => `Sparas som ${amount}.`,
    amountHint: "Exempel: -10 000 eller 2,5k",
    amountError: "Ange ett belopp, till exempel -10 000 eller 2,5k.",
    help: "Skriv beloppet som du vill. Allt det här fungerar:",
    out: "pengar ut",
    in: "pengar in",
    examples: ["-10 000", "1200", "2,5k"],
    year: "År",
    amount: "Belopp",
    cancel: "Avbryt",
    save: "Spara",
  },
};

export default function CashflowEditDialog({
  open,
  draft,
  onDraftChange,
  onSave,
  onCancel,
  language = "en",
}) {
  const text = TEXT[language] ?? TEXT.en;
  const yearId = useId();
  const amountId = useId();
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (open) setShowError(false);
  }, [open]);

  const amount = parseAmount(draft.amount, language);
  const isReadable = Number.isFinite(amount);

  function handleSubmit(event) {
    if (isReadable) {
      onSave(event);
      return;
    }
    event.preventDefault();
    setShowError(true);
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onCancel()}>
      <DialogContent
        size="help"
        className="cash-flow-edit cash-flow-edit--dialog"
      >
        <form onSubmit={handleSubmit} className="cash-flow-edit__form">
          <DialogHeader>
            <DialogTitle className="cash-flow-edit__title">
              {text.title}
            </DialogTitle>
            <DialogDescription className="cash-flow-edit__description">
              {text.description}
            </DialogDescription>
          </DialogHeader>

          <div className="form-with-help">
            <div className="form-with-help__fields">
              <div className="cash-flow-edit__field hint-field">
                <label htmlFor={yearId}>{text.year}</label>
                <Input
                  id={yearId}
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  value={draft.t}
                  onChange={(event) =>
                    onDraftChange({ ...draft, t: event.target.value })
                  }
                  aria-describedby={`${yearId}-hint`}
                  required
                />
                <FieldHint id={`${yearId}-hint`}>{text.yearHint}</FieldHint>
              </div>

              <div className="cash-flow-edit__field hint-field">
                <label htmlFor={amountId}>{text.amount}</label>
                <Input
                  id={amountId}
                  type="text"
                  autoComplete="off"
                  value={draft.amount}
                  onChange={(event) => {
                    setShowError(false);
                    onDraftChange({ ...draft, amount: event.target.value });
                  }}
                  aria-invalid={showError}
                  aria-describedby={
                    showError
                      ? `${amountId}-hint ${amountId}-error`
                      : `${amountId}-hint`
                  }
                  required
                />
                <FieldHint id={`${amountId}-hint`}>
                  {isReadable
                    ? text.reads(
                        fmtCurrency(amount, Number.isInteger(amount) ? 0 : 2),
                      )
                    : text.amountHint}
                </FieldHint>
                {showError && (
                  <p
                    id={`${amountId}-error`}
                    className="cash-flow-edit__error"
                    role="alert"
                  >
                    {text.amountError}
                  </p>
                )}
              </div>
            </div>

            <HelpPanel language={language}>
              <p>{text.help}</p>
              <ul className="help-panel__examples">
                {text.examples.map((example) => (
                  <li key={example}>
                    <code>{example}</code>{" "}
                    {example.startsWith("-") ? text.out : text.in}
                  </li>
                ))}
              </ul>
            </HelpPanel>
          </div>

          <DialogFooter className="cash-flow-edit__actions">
            <Button
              type="button"
              variant="outline"
              className="cash-flow-edit__cancel"
              onClick={onCancel}
            >
              {text.cancel}
            </Button>
            <Button type="submit">{text.save}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
