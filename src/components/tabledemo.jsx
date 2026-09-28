export default function tabledemo() {
  return (
    <section className="module">
      <h2 className="subtitle subtitle-semibold">Table layout demo</h2>

      <table className="demo-table">
        <caption className="table-caption-bottom">
          Demo table with empty cells
        </caption>
        <thead>
          <tr>
            <th>Type</th>
            <th>Value</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Example A</td>
            <td>123</td>
            <td></td>
          </tr>
          <tr>
            <td>Example B</td>
            <td>456</td>
            <td>Non-empty cell</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
