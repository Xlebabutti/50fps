import { ColumnDef } from "@tanstack/react-table"
import { DataTableColumnHeader } from "../data-table/data-table-column-header"
import { Checkbox } from "@/shared/ui/checkbox"
import { Badge } from "@/shared/ui/badge"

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
        // const status = tasks.status.enumValues.find(
        //   (status) => status === cell.getValue<Task["status"]>()
        // )

        // if (!status) return null

        // const Icon = getStatusIcon(status)

        return (
          <Badge variant="outline" className="py-1 [&>svg]:size-3.5">
            {/* <Icon /> */}
            <span className="capitalize">{row.getValue("status")}</span>
          </Badge>
        )
      },
      // meta: {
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
