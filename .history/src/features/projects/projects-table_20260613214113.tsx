"use client"

import { useReactTable, getCoreRowModel } from "@tanstack/react-table"

import { data } from "./data"

import { DataTable } from "../data-table/data-table"
import { ProjectsTableActionBar } from "./projects-table-action-bar"
import { useMemo } from "react"

export function ProjectsTable() {
  const columns = useMemo(
    () =>
      getTasksTableColumns({
        statusCounts,
        priorityCounts,
        estimatedHoursRange,
        setRowAction,
      }),
    [statusCounts, priorityCounts, estimatedHoursRange]
  )

  const table = useReactTable({
    data,

    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <DataTable
      table={table}
      menubar={<ProjectsTableActionBar table={table} />}
    ></DataTable>
  )
}
