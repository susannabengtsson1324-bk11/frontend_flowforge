import { mockPayments } from "../lib/mockpayments.js"

export default function requestbuilder({ onSend }) {
  function sendMock() {
    const newPayment = mockPayments[Math.floor(Math.random() * mockPayments.length)]
    if (onSend) onSend(newPayment)
  }

  return (
    <section className="module">
      <h2 className="subtitle subtitle-semibold">Configure request</h2>

      <label className="half-tab">
        Endpoint
        <input type="text" spellCheck={true} placeholder="/v1/charges" />
      </label>

      <label className="half-tab">
        Amount
        <input type="number" spellCheck={false} placeholder="1000" />
      </label>

      <label className="half-tab">
        Currency
        <input type="text" spellCheck={false} placeholder="usd" />
      </label>

      <button className="half-tab" onClick={sendMock}>
        SEND REQUEST (MOCK)
      </button>
    </section>
  )
}
