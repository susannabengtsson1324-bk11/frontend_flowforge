import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table.jsx";

function formatAmount(amount, currency) {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: String(currency).toUpperCase(),
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount} ${String(currency).toUpperCase()}`;
  }
}

const dayKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

export default function DataTable({ payments = [], period, onClearPeriod }) {
  const hasPeriod = Boolean(period?.start);
  const from = hasPeriod ? dayKey(period.start) : null;
  const to = hasPeriod ? dayKey(period.end ?? period.start) : null;

  const visible = hasPeriod
    ? payments.filter((payment) => payment.date >= from && payment.date <= to)
    : payments;

  return (
    <section className="payments" aria-labelledby="payments-title">
      <h4 id="payments-title" className="payments__title">
        Payment requests
      </h4>

      {hasPeriod && (
        <p className="payments__filter" role="status">
          Showing {visible.length} of {payments.length} for{" "}
          {from === to ? from : `${from} to ${to}`}.{" "}
          <button
            type="button"
            className="payments__clear"
            onClick={onClearPeriod}
          >
            Clear period
          </button>
        </p>
      )}

      <Table className="data-table" layout="fixed" captionSide="top">
        <TableCaption className="table-caption">
          Mock requests sent from Request funding
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Date</TableHead>
            <TableHead scope="col" className="table__right">
              Amount
            </TableHead>
            <TableHead scope="col">Currency</TableHead>
            <TableHead scope="col">Status</TableHead>
            <TableHead scope="col">Location</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {visible.length === 0 && (
            <TableRow>
              <TableCell colSpan={5}>
                {hasPeriod
                  ? "No requests in the selected period."
                  : "No requests yet. Send a mock request above."}
              </TableCell>
            </TableRow>
          )}

          {visible.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell>{payment.date}</TableCell>
              <TableCell className="table__right">
                {formatAmount(payment.amount, payment.currency)}
              </TableCell>
              <TableCell>{String(payment.currency).toUpperCase()}</TableCell>
              <TableCell>
                <span
                  className={`payments__status payments__status--${payment.status}`}
                >
                  {payment.status}
                </span>
              </TableCell>
              <TableCell>
                {payment.location
                  ? `${payment.location.latitude}, ${payment.location.longitude}`
                  : "Not shared"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
