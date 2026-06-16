"use client"

import { useReactTable, getCoreRowModel } from "@tanstack/react-table"

import { data } from "./vm/data"

import { DataTable } from "../data-table/data-table"
import { StreamsTableActionBar } from "./ui/projects-table-action-bar"
import { useMemo } from "react"
import { getStreamsTableColumns } from "./vm/get-streams-table-columns"

export function StreamsTable() {
  const columns = useMemo(() => getStreamsTableColumns(), [])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <DataTable table={table} menubar={<StreamsTableActionBar table={table} />}>
      children
    </DataTable>
  )
}
