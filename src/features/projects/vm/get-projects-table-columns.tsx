"use client"

import { ColumnDef } from "@tanstack/react-table"
import { DataTableColumnHeader } from "../../data-table/data-table-column-header"
import { Checkbox } from "@/shared/ui/checkbox"
import { Button } from "@/shared/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
} from "@/shared/ui/dropdown-menu"
import { CalendarIcon, Ellipsis } from "lucide-react"

import { useTransition } from "react"
import { toast } from "sonner"
import { formatDate } from "@/shared/lib/format-date"
import { Project } from "../types"
import { DataTableRowActions } from "@/features/data-table/data-table-row-actions"

// interface IGetTasksTableColumnsProps {
//   statusCounts: Record<Projects["status"], number>
//   priorityCounts: Record<Projects["priority"], number>
//   estimatedHoursRange: { min: number; max: number }
//   setRowAction: React.Dispatch<
//     React.SetStateAction<DataTableRowAction<Projects> | null>
//   >
// }

export function getProjectsTableColumns(): ColumnDef<Project>[] {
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
      cell: ({ row }) => <div className="w-1.5">{row.getValue("name")}</div>,
      enableSorting: false,
      enableHiding: false,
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
      size: 400,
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
    {
      id: "createdAt",
      accessorKey: "createdAt",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Дата создания" />
      ),
      cell: ({ cell }) => formatDate(cell.getValue<Date>()),
      meta: {
        label: "Created At",
        variant: "dateRange",
        icon: CalendarIcon,
      },
      enableColumnFilter: true,
    },
    // {
    //   id: "actions",
    //   cell: function Cell({ row }) {
    //     const [isUpdatePending, startUpdateTransition] = useTransition()

    //     return (
    //       <DropdownMenu>
    //         <DropdownMenuTrigger asChild>
    //           <Button
    //             aria-label="Open menu"
    //             variant="ghost"
    //             className="flex size-8 p-0 data-[state=open]:bg-muted"
    //           >
    //             <Ellipsis className="size-4" aria-hidden="true" />
    //           </Button>
    //         </DropdownMenuTrigger>
    //         <DropdownMenuContent align="end" className="w-40">
    //           <DropdownMenuItem onSelect={() => {}}>
    //             Редактировать
    //           </DropdownMenuItem>
    //           <DropdownMenuSeparator />
    //           <DropdownMenuItem onSelect={() => {}}>Удалить</DropdownMenuItem>
    //         </DropdownMenuContent>
    //       </DropdownMenu>
    //     )
    //   },
    //   size: 40,
    // },
    {
      id: "actions",
      cell: ({ row }) => (
        <DataTableRowActions row={row} onEdit={() => {}} onDelete={() => {}} />
      ),
      size: 50,
    },
  ]
}
