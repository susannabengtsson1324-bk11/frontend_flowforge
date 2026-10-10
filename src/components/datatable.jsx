import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./UI/table.jsx";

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

export default function DataTable({ payments = [] }) {
  return (
    <section className="payments" aria-labelledby="payments-title">
      <h3 id="payments-title" className="payments__title">
        Payment requests
      </h3>

      <Table className="data-table">
        <TableCaption className="table-caption">
          Mock requests sent from Request funding
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead className="table__right">Amount</TableHead>
            <TableHead>Currency</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {payments.length === 0 && (
            <TableRow>
              <TableCell colSpan={4}>
                No requests yet. Send a mock request above.
              </TableCell>
            </TableRow>
          )}

          {payments.map((payment) => (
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
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
