"use client"

import { useReactTable, getCoreRowModel } from "@tanstack/react-table"

import { DataTable } from "../data-table/data-table"
import { StreamsTableActionBar } from "./ui/streams-table-action-bar"
import { useMemo } from "react"
import { getStreamsTableColumns } from "./vm/get-streams-table-columns"
import { data } from "../projects/vm/data"
import { streams } from "./vm/data"

export function StreamsTable() {
  const columns = useMemo(() => getStreamsTableColumns(), [])

  const table = useReactTable({
    streams,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <DataTable table={table} menubar={<StreamsTableActionBar table={table} />}>
      children
    </DataTable>
  )
}
