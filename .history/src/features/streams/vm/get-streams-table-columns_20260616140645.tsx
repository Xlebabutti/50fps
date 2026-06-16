"use client"

import { ColumnDef } from "@tanstack/react-table"
import { DataTableColumnHeader } from "../../data-table/data-table-column-header"
import { Checkbox } from "@/shared/ui/checkbox"

import { CalendarIcon, UserIcon } from "lucide-react"

import { formatDate } from "@/shared/lib/format-date"

import { DataTableRowActions } from "@/features/data-table/data-table-row-actions"
import { Stream } from "../types"

export function getStreamsTableColumns(): ColumnDef<Stream>[] {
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
      cell: ({ row }) => (
        <div className="min-w-[150px] font-medium">{row.getValue("name")}</div>
      ),
      enableSorting: true,
      enableHiding: false,
      size: 200,
    },
    {
      id: "description",
      accessorKey: "description",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Описание" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[400px] min-w-[200px] truncate">
          {row.getValue("description")}
        </div>
      ),
      enableSorting: false,
      enableHiding: true,
      size: 400,
    },
    {
      id: "streamUrl",
      accessorKey: "streamUrl",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Ссылка потока" />
      ),
      cell: ({ row }) => {
        const url = row.getValue<string>("streamUrl")
        return (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block max-w-[250px] truncate text-primary underline-offset-2 hover:underline"
          >
            {url}
          </a>
        )
      },
      enableSorting: false,
      enableHiding: true,
      size: 300,
    },
    {
      id: "streamKey",
      accessorKey: "streamKey",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Ключ потока" />
      ),
      cell: ({ row }) => (
        <div className="font-mono text-sm">{row.getValue("streamKey")}</div>
      ),
      enableSorting: false,
      enableHiding: true,
      size: 200,
    },
    {
      id: "createdBy",
      accessorKey: "createdBy",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Создатель" />
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <UserIcon className="size-3.5 text-muted-foreground" />
          <span>{row.getValue("createdBy")}</span>
        </div>
      ),
      meta: {
        label: "Created By",
        icon: UserIcon,
      },
      enableColumnFilter: true,
      enableSorting: true,
      size: 150,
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
      enableSorting: true,
      size: 180,
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <DataTableRowActions row={row} onEdit={() => {}} onDelete={() => {}} />
      ),
      size: 50,
    },
  ]
}
