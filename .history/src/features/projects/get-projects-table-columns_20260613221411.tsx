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
      size: 40,
    },
    {
      id: "name",
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Название" />
      ),
      cell: ({ row }) => <div className="w-20">{row.getValue("name")}</div>,
      enableSorting: false,
      enableHiding: false,
      size: 40,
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
      size: 4,
    },
    {
      id: "status",
      accessorKey: "status",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Статус" />
      ),
      cell: ({ row }) => {
        return (
          <Badge
            variant="outline"
            className="rounded-2xl!! border py-1 [&>svg]:size-3.5"
          >
            <ArrowBigDown />
            <span className="capitalize">{row.getValue("status")}</span>
          </Badge>
        )
      },

      //   label: "Status",
      //   variant: "multiSelect",
      //   options: tasks.status.enumValues.map((status) => ({
      //     label: status.charAt(0).toUpperCase() + status.slice(1),
      //     value: status,
      //     count: statusCounts[status],
      //     icon: getStatusIcon(status),
      //   })),
      //   icon: CircleDashed,
      // },
      enableColumnFilter: true,
    },
  ]
}
