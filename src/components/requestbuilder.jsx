import { useState } from "react";
import { toast } from "sonner";

const STATUSES = ["succeeded", "pending", "failed"];
const ENDPOINT = "/v1/charges";

export default function RequestBuilder({ onSend }) {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("usd");
  const [status, setStatus] = useState("succeeded");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    const value = Number(amount);
    if (!amount || !Number.isFinite(value) || value <= 0) {
      nextErrors.amount = "Enter an amount greater than 0.";
    }
    if (!/^[a-z]{3}$/i.test(currency.trim())) {
      nextErrors.currency = "Use a 3-letter code, like usd.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSend?.({
      date: new Date().toISOString().slice(0, 10),
      amount: value,
      currency: currency.trim().toLowerCase(),
      status,
    });
    toast.success("Mock payment added.");
    setAmount("");
  }

  return (
    <form className="rb" onSubmit={handleSubmit} noValidate>
      <h4 className="rb__title">Add mock payment</h4>
      <p className="rb__endpoint">
        Simulates <code>POST {ENDPOINT}</code>. Nothing is sent.
      </p>

      <div className="rb__fields">
        <label className="rb__field" htmlFor="rb-amount">
          <span className="rb__label">Amount</span>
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
        </label>

        <label className="rb__field" htmlFor="rb-currency">
          <span className="rb__label">Currency</span>
          <input
            id="rb-currency"
            type="text"
            maxLength={3}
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
        </label>

        <label className="rb__field" htmlFor="rb-status">
          <span className="rb__label">Status</span>
          <select
            id="rb-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {STATUSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit" className="rb__submit">
        Add mock payment
      </button>
    </form>
  );
}
