import { ColumnDef } from "@tanstack/react-table"
import { Employee } from "./data"
import { DataTableColumnHeader } from "../data-table/data-table-column-header"

interface IGetProjectsTableColumnsProps {}

export function getProjectsTableColumns(): ColumnDef<any>[] {
  return [
    {
      id: "code",
      accessorKey: "code",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Task" />
      ),
      cell: ({ row }) => <div className="w-20">{row.getValue("code")}</div>,
      enableSorting: false,
      enableHiding: false,
    },
  ]
}
