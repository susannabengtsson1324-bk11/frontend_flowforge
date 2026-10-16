import { useId } from "react";
import { Button } from "./ui/button.jsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog.jsx";
import { Input } from "./ui/input.jsx";

const TEXT = {
  en: {
    title: "Edit cash flow",
    description:
      "Year 0 is today. Use a negative amount for money going out and a positive amount for money coming in.",
    year: "Year",
    amount: "Amount",
    cancel: "Cancel",
    save: "Save",
  },
  sv: {
    title: "Redigera kassaflöde",
    description:
      "År 0 är idag. Använd ett negativt belopp för pengar som går ut och ett positivt för pengar som kommer in.",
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

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onCancel()}>
      <DialogContent className="cash-flow-edit cash-flow-edit--dialog">
        <form onSubmit={onSave} className="cash-flow-edit__form">
          <DialogHeader>
            <DialogTitle className="cash-flow-edit__title">
              {text.title}
            </DialogTitle>
            <DialogDescription className="cash-flow-edit__description">
              {text.description}
            </DialogDescription>
          </DialogHeader>

          <div className="cash-flow-edit__field">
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
              required
            />
          </div>

          <div className="cash-flow-edit__field">
            <label htmlFor={amountId}>{text.amount}</label>
            <Input
              id={amountId}
              type="number"
              step="any"
              inputMode="decimal"
              value={draft.amount}
              onChange={(event) =>
                onDraftChange({ ...draft, amount: event.target.value })
              }
              required
            />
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
