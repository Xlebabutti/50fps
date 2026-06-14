import { ColumnDef } from "@tanstack/react-table"
import { DataTableColumnHeader } from "../data-table/data-table-column-header"
import { Checkbox } from "@/shared/ui/checkbox"
import { Badge } from "@/shared/ui/badge"
import { ArrowBigDown } from "lucide-react"

export function getProjectsTableColumns(): ColumnDef<any>[] {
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
        <Checkbox
          aria-label="Select row"
          className="translate-y-0.5"
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
        />
      ),
      enableHiding: false,
      enableSorting: false,
      size: 10,
      maxSize: 20,
    },
    {
      id: "name",
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Название" />
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          {row.getValue("name")}
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
      size: 100,
    },
    {
      id: "description",
      accessorKey: "description",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Описание" />
      ),
      cell: ({ row }) => (
        <div className="w-20">{row.getValue("description")}</div>
      ),
      enableSorting: false,
      enableHiding: false,
      size: 200,
      maxSize: 200,
    },

    {
      id: "status",
      accessorKey: "status",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Статус" />
      ),
      cell: ({ row }) => {
        return (
          <div className="py-1 [&>svg]:size-3.5">
            <span className="capitalize">{row.getValue("status")}</span>
          </div>
        )
      },
      enableColumnFilter: true,
    },
  ]
}
