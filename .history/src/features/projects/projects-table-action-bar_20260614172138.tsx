"use client"

import type { Table } from "@tanstack/react-table"
import { ArrowUp, CheckCircle2, Download, Trash2, X } from "lucide-react"

import {
  ActionBar,
  ActionBarClose,
  ActionBarGroup,
  ActionBarItem,
  ActionBarSelection,
  ActionBarSeparator,
} from "@/shared/ui/action-bar"
import { DropdownMenu, DropdownMenuTrigger } from "@/shared/ui/dropdown-menu"
import { useCallback } from "react"

interface IProjectsTableActionBar {
  table: Table<any>
}

export function ProjectsTableActionBar({ table }: IProjectsTableActionBar) {
  const rows = table.getFilteredSelectedRowModel().rows

  const onOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        table.toggleAllRowsSelected(false)
      }
    },
    [table]
  )

  const onTaskUpdate = useCallback(() => {
    alert("onTaskUpdate")
  }, [])

  const onTaskDelete = useCallback(() => {
    alert("onTaskDelete")
  }, [])

  return (
    <ActionBar open={rows.length > 0} onOpenChange={onOpenChange}>
      <ActionBarSelection>
        <span className="font-medium">{rows.length}</span>
        <span>selected</span>
        <ActionBarSeparator />
      </ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarGroup>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <ActionBarItem>
              <CheckCircle2 />
              Status
            </ActionBarItem>
          </DropdownMenuTrigger>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <ActionBarItem>
              <ArrowUp />
              Priority
            </ActionBarItem>
          </DropdownMenuTrigger>
        </DropdownMenu>
        <ActionBarItem onClick={() => {}}>
          <Download />
          Export
        </ActionBarItem>
        <ActionBarItem variant="destructive" onClick={onTaskDelete}>
          <Trash2 />
          Delete
        </ActionBarItem>
        <ActionBarItem variant="destructive" onClick={onTaskDelete}>
          <Trash2 />
          Delete
        </ActionBarItem>
      </ActionBarGroup>
      <ActionBarClose>
        <X />
      </ActionBarClose>
    </ActionBar>
  )
}
