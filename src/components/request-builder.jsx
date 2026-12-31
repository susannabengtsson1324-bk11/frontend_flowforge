import { useState } from "react";
import { toast } from "sonner";
import { parseAmount } from "../lib/currency-formatter.js";
import { Combobox } from "./ui/combobox.jsx";
import {
  FieldHint,
  fillIn,
  FloatingField,
  HelpLink,
  HelpPanel,
} from "./ui/form.jsx";

// The values are sent to onSend() as-is; only the labels are translated.
const STATUSES = ["succeeded", "pending", "failed"];
const CURRENCIES = ["sek", "usd", "eur"];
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
    currencyList: "Currencies",
    currencyError: "Use a 3-letter code, like usd.",
    added: "Mock payment added.",
    anAmount: "an amount",
    aCurrency: "a currency",
    amountHint: "Example: 1,000 or 2.5k",
    currencyHint: "Pick one, or type three letters.",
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
    currencyList: "Valutor",
    currencyError: "Använd en kod med 3 bokstäver, till exempel usd.",
    added: "Testbetalning tillagd.",
    anAmount: "ett belopp",
    aCurrency: "en valuta",
    amountHint: "Exempel: 1 000 eller 2,5k",
    currencyHint: "Välj en, eller skriv tre bokstäver.",
    statusHint: "Resultatet du vill testa.",
    why: "Varför frågar vi efter det här?",
    whyText:
      "Belopp, valuta och status blir en rad i betalningstabellen. Raden försvinner när du laddar om sidan.",
    privacy:
      "det här är ett test och inga pengar dras. Skriv aldrig kort- eller kontonummer här.",
  },
};

export default function RequestBuilder({
  onSend,
  language = "en",
  defaultCurrency = "usd",
}) {
  const t = TEXT[language] ?? TEXT.en;
  const [amount, setAmount] = useState("");
  // Follows the currency chosen in the sidebar until the user types another.
  const [typedCurrency, setTypedCurrency] = useState(null);
  const currency = typedCurrency ?? defaultCurrency.toLowerCase();
  const [status, setStatus] = useState("succeeded");
  const [errors, setErrors] = useState({});

  // The button stays off until both fields have been filled in.
  const isFilled = amount.trim() && currency.trim();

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
            <FloatingField label={t.amount} htmlFor="request-builder-amount">
              <input
                id="request-builder-amount"
                type="text"
                autoComplete="off"
                placeholder={fillIn(t.anAmount, language)}
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={
                  errors.amount
                    ? "request-builder-amount-hint request-builder-amount-error"
                    : "request-builder-amount-hint"
                }
              />
            </FloatingField>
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
            <FloatingField
              label={t.currency}
              htmlFor="request-builder-currency"
            >
              <Combobox
                id="request-builder-currency"
                maxLength={3}
                spellCheck={false}
                options={CURRENCIES}
                listLabel={t.currencyList}
                placeholder={fillIn(t.aCurrency, language)}
                value={currency}
                onChange={setTypedCurrency}
                aria-invalid={Boolean(errors.currency)}
                aria-describedby={
                  errors.currency
                    ? "request-builder-currency-hint request-builder-currency-error"
                    : "request-builder-currency-hint"
                }
              />
            </FloatingField>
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
            <FloatingField label={t.status} htmlFor="request-builder-status">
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
            </FloatingField>
            <FieldHint id="request-builder-status-hint">
              {t.statusHint}
            </FieldHint>
          </div>
        </div>

        <HelpPanel language={language} privacy={t.privacy}>
          <HelpLink question={t.why}>{t.whyText}</HelpLink>
        </HelpPanel>
      </div>

      <button
        type="submit"
        className="request-builder__submit"
        disabled={!isFilled}
      >
        {t.submit}
      </button>
    </form>
  );
}
