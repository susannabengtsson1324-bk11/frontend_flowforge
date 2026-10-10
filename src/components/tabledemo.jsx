import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./UI/table.jsx";

export default function tabledemo() {
  return (
    <section className="module">
      <h2 className="subtitle subtitle-semibold">Table layout demo</h2>

      <Table className="demo-table">
        <TableCaption className="table-caption-bottom">
          Demo table with empty cells
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Value</TableHead>
            <TableHead>Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Example A</TableCell>
            <TableCell>123</TableCell>
            <TableCell></TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Example B</TableCell>
            <TableCell>456</TableCell>
            <TableCell>Non-empty cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </section>
  );
}
