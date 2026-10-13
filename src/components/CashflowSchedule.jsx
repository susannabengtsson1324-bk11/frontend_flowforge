import { useId, useState } from "react";
import { Copy, Pencil, Plus, Trash2 } from "lucide-react";
import { fmtCurrency } from "../lib/finance.js";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./UI/alertbox.jsx";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "./UI/context-menue.jsx";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./UI/table.jsx";

const LABELS = {
  en: {
    title: "Cash-flow schedule",
    description:
      "Projected cash flows by year. Use the row buttons or right-click a row for actions.",
    add: "Add cash flow",
    year: "Year",
    type: "Type",
    amount: "Amount",
    cumulative: "Cumulative",
    actions: "Actions",
    initial: "Initial investment",
    inflow: "Inflow",
    outflow: "Outflow",
    net: "Net cash flow",
    caption: "Net cash flow is the undiscounted sum of all years.",
    edit: "Edit",
    duplicate: "Duplicate",
    remove: "Delete",
    cancel: "Cancel",
    deleteTitle: (year) => `Delete year ${year}?`,
    deleteBody:
      "This removes the cash flow and updates the NPV, timeline, and spreadsheet.",
    rowLabel: (year) => `Year ${year}`,
    positive: "positive",
    negative: "negative",
  },
  sv: {
    title: "Kassaflödesschema",
    description:
      "Beräknade kassaflöden per år. Använd radens knappar eller högerklicka för åtgärder.",
    add: "Lägg till kassaflöde",
    year: "År",
    type: "Typ",
    amount: "Belopp",
    cumulative: "Ackumulerat",
    actions: "Åtgärder",
    initial: "Startinvestering",
    inflow: "Inflöde",
    outflow: "Utflöde",
    net: "Nettokassaflöde",
    caption: "Nettokassaflödet är den odiskonterade summan av alla år.",
    edit: "Redigera",
    duplicate: "Duplicera",
    remove: "Ta bort",
    cancel: "Avbryt",
    deleteTitle: (year) => `Ta bort år ${year}?`,
    deleteBody:
      "Kassaflödet tas bort och NPV, tidslinje och kalkylblad uppdateras.",
    rowLabel: (year) => `År ${year}`,
    positive: "positivt",
    negative: "negativt",
  },
};

function amountClass(amount) {
  return amount < 0 ? "cash-flow-amount--out" : "cash-flow-amount--in";
}

export default function CashflowSchedule({
  cashflows = [],
  language = "en",
  onAdd,
  onEdit,
  onDuplicate,
  onDelete,
}) {
  const text = LABELS[language] ?? LABELS.en;
  const [deleteIndex, setDeleteIndex] = useState(null);
  const headingId = useId();

  // Rows keep their index in the source array so actions target the right entry.
  let running = 0;
  const rows = cashflows
    .map((cashflow, index) => ({ ...cashflow, index }))
    .sort((a, b) => a.t - b.t)
    .map((row) => {
      running += Number(row.amount) || 0;
      return { ...row, cumulative: running };
    });
  const net = running;

  const typeLabel = (row) => {
    if (row.t === 0 && row.amount < 0) return text.initial;
    return row.amount < 0 ? text.outflow : text.inflow;
  };

  const confirmDelete = () => {
    if (deleteIndex !== null) onDelete?.(deleteIndex);
    setDeleteIndex(null);
  };

  return (
    <section
      aria-labelledby={headingId}
      className="my-6 w-full min-w-0 cash-flow-schedule"
    >
      <header className="cash-flow-schedule__header">
        <span className="cash-flow-schedule__pipe" aria-hidden="true" />
        <div>
          <h2 id={headingId} className="cash-flow-heading">
            {text.title}
          </h2>
          <p className="cash-flow-schedule__description">{text.description}</p>
        </div>
        <button
          type="button"
          className="cash-flow-schedule__add"
          onClick={onAdd}
        >
          <Plus size={14} aria-hidden="true" />
          {text.add}
        </button>
      </header>

      <div className="cash-flow-schedule__table-wrap">
        <Table className="cash-flow-table" layout="fixed" collapse="separate">
          <TableCaption>{text.caption}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>{text.year}</TableHead>
              <TableHead>{text.type}</TableHead>
              <TableHead className="table__right">{text.amount}</TableHead>
              <TableHead className="table__right">{text.cumulative}</TableHead>
              <TableHead className="table__right">{text.actions}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <ContextMenu key={row.id}>
                <ContextMenuTrigger asChild>
                  <TableRow className="cash-flow-row">
                    <TableCell>{row.t}</TableCell>
                    <TableCell>{typeLabel(row)}</TableCell>
                    <TableCell
                      className={`table__right ${amountClass(row.amount)}`}
                    >
                      <span className="cash-flow-sr">
                        {row.amount < 0 ? text.negative : text.positive}{" "}
                      </span>
                      {fmtCurrency(row.amount, 0)}
                    </TableCell>
                    <TableCell
                      className={`table__right ${amountClass(row.cumulative)}`}
                    >
                      {fmtCurrency(row.cumulative, 0)}
                    </TableCell>
                    <TableCell className="table__right">
                      <div className="cash-flow-actions">
                        <button
                          type="button"
                          className="cash-flow-actions__button"
                          aria-label={`${text.edit}: ${text.rowLabel(row.t)}`}
                          title={text.edit}
                          onClick={() => onEdit?.(row.index)}
                        >
                          <Pencil size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="cash-flow-actions__button"
                          aria-label={`${text.duplicate}: ${text.rowLabel(row.t)}`}
                          title={text.duplicate}
                          onClick={() => onDuplicate?.(row.index)}
                        >
                          <Copy size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="cash-flow-actions__button cash-flow-actions__button--danger"
                          aria-label={`${text.remove}: ${text.rowLabel(row.t)}`}
                          title={text.remove}
                          disabled={cashflows.length <= 1}
                          onClick={() => setDeleteIndex(row.index)}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                </ContextMenuTrigger>

                <ContextMenuContent>
                  <ContextMenuLabel>{text.rowLabel(row.t)}</ContextMenuLabel>
                  <ContextMenuSeparator />
                  <ContextMenuItem
                    onSelect={() => setTimeout(() => onEdit?.(row.index), 0)}
                  >
                    {text.edit}
                  </ContextMenuItem>
                  <ContextMenuItem onSelect={() => onDuplicate?.(row.index)}>
                    {text.duplicate}
                  </ContextMenuItem>
                  <ContextMenuItem
                    disabled={cashflows.length <= 1}
                    onSelect={() =>
                      setTimeout(() => setDeleteIndex(row.index), 0)
                    }
                  >
                    {text.remove}
                  </ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>{text.net}</TableCell>
              <TableCell className={`table__right ${amountClass(net)}`}>
                {fmtCurrency(net, 0)}
              </TableCell>
              <TableCell colSpan={2} />
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      <AlertDialog
        open={deleteIndex !== null}
        onOpenChange={(open) => !open && setDeleteIndex(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {text.deleteTitle(cashflows[deleteIndex]?.t ?? "")}
            </AlertDialogTitle>
            <AlertDialogDescription>{text.deleteBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{text.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              {text.remove}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
