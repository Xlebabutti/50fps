"use client"

import { useSidebar } from "../vm/use-sidebar"
import { NavHeader } from "./nav-header"
import { NavUser } from "./nav-user"

import { cn } from "@/shared/lib/utils"

export function AppSidebar() {
  const { isCollapsed } = useSidebar()

  return (
    <aside
      className={cn(
        "fixed left-0 z-50 flex h-full flex-col border-r border-border bg-background transition-all duration-100 ease-in-out",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <NavHeader />
      {/* <NavUser /> */}
    </aside>
  )
}
