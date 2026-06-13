import { ColumnDef } from "@tanstack/react-table"
import { Employee } from "./data"

interface IGetProjectsTableColumnsProps {}

export function getTasksTableColumns(): ColumnDef<any>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          aria-label="Select all"
          className="translate-y-0.5"
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        />
      ),
      cell: ({ row }) => (
      ),
      enableHiding: false,
      enableSorting: false,
      size: 40,
    },]
}
