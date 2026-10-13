import { useState } from "react";
import { toast } from "sonner";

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
    currencyError: "Use a 3-letter code, like usd.",
    added: "Mock payment added.",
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
    currencyError: "Använd en kod med 3 bokstäver, till exempel usd.",
    added: "Testbetalning tillagd.",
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
    const value = Number(amount);
    if (!amount || !Number.isFinite(value) || value <= 0) {
      nextErrors.amount = t.amountError;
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

  // Each field is a div with a separate <label>, so the error message is no
  // longer part of the label text (it was inside the <label> before, which
  // made screen readers read the error as part of the field's name).
  return (
    <form className="rb" onSubmit={handleSubmit} noValidate>
      <h4 className="rb__title">{t.title}</h4>
      <p className="rb__endpoint">
        {t.simulatesBefore}
        <code>POST {ENDPOINT}</code>
        {t.simulatesAfter}
      </p>

      <div className="rb__fields">
        <div className="rb__field">
          <label className="rb__label" htmlFor="rb-amount">
            {t.amount}
          </label>
          <input
            id="rb-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="1000"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            aria-invalid={Boolean(errors.amount)}
            aria-describedby={errors.amount ? "rb-amount-error" : undefined}
          />
          {errors.amount && (
            <span id="rb-amount-error" className="rb__error" role="alert">
              {errors.amount}
            </span>
          )}
        </div>

        <div className="rb__field">
          <label className="rb__label" htmlFor="rb-currency">
            {t.currency}
          </label>
          <input
            id="rb-currency"
            type="text"
            maxLength={3}
            autoComplete="off"
            spellCheck={false}
            placeholder="usd"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            aria-invalid={Boolean(errors.currency)}
            aria-describedby={errors.currency ? "rb-currency-error" : undefined}
          />
          {errors.currency && (
            <span id="rb-currency-error" className="rb__error" role="alert">
              {errors.currency}
            </span>
          )}
        </div>

        <div className="rb__field">
          <label className="rb__label" htmlFor="rb-status">
            {t.status}
          </label>
          <select
            id="rb-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {STATUSES.map((option) => (
              <option key={option} value={option}>
                {t.statuses[option]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="rb__submit">
        {t.submit}
      </button>
    </form>
  );
}
