import { ColumnDef } from "@tanstack/react-table"
import { Employee } from "./data"
import { DataTableColumnHeader } from "../data-table/data-table-column-header"

export function getProjectsTableColumns(): ColumnDef<any>[] {
  return [
    {
      id: "code",
      accessorKey: "code",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Projects" />
      ),
      cell: ({ row }) => <div className="w-20">{row.getValue("code")}</div>,
      enableSorting: false,
      enableHiding: false,
    },
  ]
}
