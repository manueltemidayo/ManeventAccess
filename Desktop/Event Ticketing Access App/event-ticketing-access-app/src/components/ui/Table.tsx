import Paper from "@mui/material/Paper";
import MuiTable from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import type { DataTableProps } from "@/types/ui";

/** Reusable table driven by column definitions, not by feature-specific code. */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  caption,
  size = "medium",
  dense = false,
  minWidth = 640,
  emptyMessage = "No records to display.",
}: DataTableProps<T>) {
  const cellSize = dense || size === "small" ? "small" : "medium";

  return (
    <TableContainer component={Paper} variant="outlined" elevation={0}>
      <MuiTable size={cellSize} sx={{ minWidth }}>
        {caption ? (
          <caption style={{ textAlign: "left", padding: "8px 16px" }}>
            {caption}
          </caption>
        ) : null}
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                align={column.align ?? "left"}
                sx={{ minWidth: column.minWidth }}
              >
                {column.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center" sx={{ py: 4 }}>
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={rowKey(row)} hover>
                {columns.map((column) => (
                  <TableCell key={column.id} align={column.align ?? "left"}>
                    {column.accessor(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
}
