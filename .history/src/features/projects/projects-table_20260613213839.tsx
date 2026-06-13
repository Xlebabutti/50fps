"use client"

import { useReactTable, getCoreRowModel } from "@tanstack/react-table"

import { data } from "./data"
import { columns } from "./columns.tsx"
import { DataTable } from "../data-table/data-table"
import { ProjectsTableActionBar } from "./projects-table-action-bar"

export function ProjectsTable() {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <DataTable
      table={table}
      menubar={<ProjectsTableActionBar table={table} />}
    ></DataTable>
  )
}
