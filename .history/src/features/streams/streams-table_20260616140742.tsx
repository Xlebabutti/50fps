"use client"

import { useReactTable, getCoreRowModel } from "@tanstack/react-table"

import { DataTable } from "../data-table/data-table"
import { StreamsTableActionBar } from "./ui/streams-table-action-bar"
import { useMemo } from "react"
import { getStreamsTableColumns } from "./vm/get-streams-table-columns"

import { data } from "./vm/data"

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
