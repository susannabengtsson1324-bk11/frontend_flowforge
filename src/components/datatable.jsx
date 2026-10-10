import { useState } from "react";
import { mockPayments } from "../lib/mockPayments";
import { ResponsiveImage } from "./UI/responsive-image.jsx";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./UI/table.jsx";

export default function DataTable() {
  const [payments, setPayments] = useState([]);
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    text: "",
  });
  const [spotlightX, setSpotlightX] = useState(null);

  function addMockPayment(payment) {
    setPayments((prev) => [...prev, payment]);
  }

  function handleRowHover(event, payment) {
    setTooltip({
      visible: true,
      x: event.clientX + 12,
      y: event.clientY + 12,
      text: `Date: ${payment.date} | Amount: ${payment.amount} ${payment.currency} | Status: ${payment.status}`,
    });

    setSpotlightX(event.clientX);
  }

  function handleRowLeave() {
    setTooltip({ visible: false, x: 0, y: 0, text: "" });
    setSpotlightX(null);
  }

  return (
    <section className="module">
      <h2 className="subtitle subtitle-semibold">Data visualization</h2>

      <figure>
        <ResponsiveImage
          src="/chart-placeholder.png"
          alt="Line chart showing mock payment amounts over time"
          aspectRatio="16 / 9"
          fittingType="fit"
          className="datatable__chart"
        />
        <figcaption className="body-text">
          Mock payment amounts over time, with highlighted data points and a
          spotlight line.
        </figcaption>
      </figure>

      <Table className="data-table">
        <TableCaption className="table-caption">
          Mock payments (hover for datatips)
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Currency</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {payments.length === 0 && (
            <TableRow>
              <TableCell colSpan={4}>No data yet – send a mock request.</TableCell>
            </TableRow>
          )}

          {payments.map((payment, index) => (
            <TableRow
              key={index}
              className="data-row"
              onMouseMove={(event) => handleRowHover(event, payment)}
              onMouseLeave={handleRowLeave}
              style={{
                backgroundColor:
                  tooltip.visible && tooltip.text.includes(payment.date)
                    ? "rgba(0,255,102,0.15)"
                    : "transparent",
              }}
            >
              <TableCell>{payment.date}</TableCell>
              <TableCell>{payment.amount}</TableCell>
              <TableCell>{payment.currency}</TableCell>
              <TableCell>{payment.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {tooltip.visible && (
        <div
          className="tooltip"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            opacity: 1,
            position: "fixed",
          }}
        >
          {tooltip.text}
        </div>
      )}

      {spotlightX !== null && (
        <div
          className="spotlight-line"
          style={{
            left: spotlightX,
            top: 0,
            height: "100vh",
            opacity: 0.4,
            position: "fixed",
          }}
        />
      )}
    </section>
  );
}
