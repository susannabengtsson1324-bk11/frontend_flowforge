import { useState } from "react";
import { toast } from "sonner";
import { parseAmount } from "../lib/currency-formatter.js";
import { FieldHint, HelpLink, HelpPanel } from "./ui/form.jsx";

// The values are sent to onSend() as-is; only the labels are translated.
const STATUSES = ["succeeded", "pending", "failed"];
const ENDPOINT = "/v1/charges";

const TEXT = {
  en: {
    title: "Add mock payment",
    simulatesBefore: "Simulates ",
    simulatesAfter: ". Nothing is sent.",
    amount: "Amount",
    currency: "Currency",
    status: "Status",
    statuses: {
      succeeded: "succeeded",
      pending: "pending",
      failed: "failed",
    },
    submit: "Add mock payment",
    amountError: "Enter an amount greater than 0.",
    currencyInAmount: "Leave out the currency here. It has its own field.",
    currencyError: "Use a 3-letter code, like usd.",
    added: "Mock payment added.",
    amountHint: "Example: 1,000 or 2.5k",
    currencyHint: "Three letters, like usd.",
    statusHint: "The result you want to test.",
    why: "Why do we ask for this information?",
    whyText:
      "The amount, currency and status fill one row in the payments table. The row disappears when you reload the page.",
    privacy:
      "this is a test, so no money is taken. Never enter card or account numbers here.",
  },
  sv: {
    title: "Lägg till testbetalning",
    simulatesBefore: "Simulerar ",
    simulatesAfter: ". Inget skickas.",
    amount: "Belopp",
    currency: "Valuta",
    status: "Status",
    statuses: {
      succeeded: "lyckades",
      pending: "väntar",
      failed: "misslyckades",
    },
    submit: "Lägg till testbetalning",
    amountError: "Ange ett belopp större än 0.",
    currencyInAmount: "Skriv inte valutan här. Den har ett eget fält.",
    currencyError: "Använd en kod med 3 bokstäver, till exempel usd.",
    added: "Testbetalning tillagd.",
    amountHint: "Exempel: 1 000 eller 2,5k",
    currencyHint: "Tre bokstäver, t.ex. usd.",
    statusHint: "Resultatet du vill testa.",
    why: "Varför frågar vi efter det här?",
    whyText:
      "Belopp, valuta och status blir en rad i betalningstabellen. Raden försvinner när du laddar om sidan.",
    privacy:
      "det här är ett test och inga pengar dras. Skriv aldrig kort- eller kontonummer här.",
  },
};

export default function RequestBuilder({ onSend, language = "en" }) {
  const t = TEXT[language] ?? TEXT.en;
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("usd");
  const [status, setStatus] = useState("succeeded");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    const value = parseAmount(amount, language);
    if (!Number.isFinite(value) || value <= 0) {
      nextErrors.amount = t.amountError;
    } else if (/kr|sek|usd|eur|[$€]/i.test(amount)) {
      // "10 kr" with usd in the next field would be saved as 10 dollars.
      nextErrors.amount = t.currencyInAmount;
    }
    if (!/^[a-z]{3}$/i.test(currency.trim())) {
      nextErrors.currency = t.currencyError;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSend?.({
      date: new Date().toISOString().slice(0, 10),
      amount: value,
      currency: currency.trim().toLowerCase(),
      status,
    });
    toast.success(t.added);
    setAmount("");
  }

  return (
    <form className="request-builder" onSubmit={handleSubmit} noValidate>
      <h4 className="request-builder__title">{t.title}</h4>
      <p className="request-builder__endpoint">
        {t.simulatesBefore}
        <code>POST {ENDPOINT}</code>
        {t.simulatesAfter}
      </p>

      <div className="form-with-help">
        <div className="request-builder__fields">
          <div className="request-builder__field hint-field">
            <label
              className="request-builder__label"
              htmlFor="request-builder-amount"
            >
              {t.amount}
            </label>
            <input
              id="request-builder-amount"
              type="text"
              autoComplete="off"
              placeholder="1000"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={
                errors.amount
                  ? "request-builder-amount-hint request-builder-amount-error"
                  : "request-builder-amount-hint"
              }
            />
            <FieldHint id="request-builder-amount-hint">
              {t.amountHint}
            </FieldHint>
            {errors.amount && (
              <span
                id="request-builder-amount-error"
                className="request-builder__error"
                role="alert"
              >
                {errors.amount}
              </span>
            )}
          </div>

          <div className="request-builder__field hint-field">
            <label
              className="request-builder__label"
              htmlFor="request-builder-currency"
            >
              {t.currency}
            </label>
            <input
              id="request-builder-currency"
              type="text"
              maxLength={3}
              autoComplete="off"
              spellCheck={false}
              placeholder="usd"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              aria-invalid={Boolean(errors.currency)}
              aria-describedby={
                errors.currency
                  ? "request-builder-currency-hint request-builder-currency-error"
                  : "request-builder-currency-hint"
              }
            />
            <FieldHint id="request-builder-currency-hint">
              {t.currencyHint}
            </FieldHint>
            {errors.currency && (
              <span
                id="request-builder-currency-error"
                className="request-builder__error"
                role="alert"
              >
                {errors.currency}
              </span>
            )}
          </div>

          <div className="request-builder__field hint-field">
            <label
              className="request-builder__label"
              htmlFor="request-builder-status"
            >
              {t.status}
            </label>
            <select
              id="request-builder-status"
              aria-describedby="request-builder-status-hint"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              {STATUSES.map((option) => (
                <option key={option} value={option}>
                  {t.statuses[option]}
                </option>
              ))}
            </select>
            <FieldHint id="request-builder-status-hint">
              {t.statusHint}
            </FieldHint>
          </div>
        </div>

        <HelpPanel language={language} privacy={t.privacy}>
          <HelpLink question={t.why}>{t.whyText}</HelpLink>
        </HelpPanel>
      </div>

      <button type="submit" className="request-builder__submit">
        {t.submit}
      </button>
    </form>
  );
}
