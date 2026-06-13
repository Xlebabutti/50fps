"use client"

import { useReactTable, getCoreRowModel } from "@tanstack/react-table"

import { data } from "./data"
import { columns } from "./columns"
import { DataTable } from "../data-table/data-table"
import { TasksTableActionBar } from "../../../.history/src/features/projects/projects-table-action-bar_20260613184942"

export function ProjectsTable() {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <DataTable
      table={table}
      menubar={<TasksTableActionBar table={table} />}
    ></DataTable>
  )
}
