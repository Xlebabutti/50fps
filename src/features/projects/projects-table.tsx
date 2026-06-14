"use client"

import { useReactTable, getCoreRowModel } from "@tanstack/react-table"

import { data } from "./vm/data"

import { DataTable } from "../data-table/data-table"
import { ProjectsTableActionBar } from "./ui/projects-table-action-bar"
import { useMemo } from "react"
import { getProjectsTableColumns } from "./vm/get-projects-table-columns"

export function ProjectsTable() {
  const columns = useMemo(() => getProjectsTableColumns(), [])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <DataTable table={table} menubar={<ProjectsTableActionBar table={table} />}>
      children
    </DataTable>
  )
}
