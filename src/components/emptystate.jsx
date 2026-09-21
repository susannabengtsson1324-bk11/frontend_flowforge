export default function EmptyState() {
  return (
    <section className="module">
      <div className="sprite sprite-empty"></div>

      <h3 className="subtitle subtitle-empty">No requests yet</h3>

      <p className="body-text">
        Start by configuring a request. Once you send it, mock data will appear in the table below.
      </p>

      <button className="half-tab">CREATE MOCK REQUEST</button>
    </section>
  )
}

