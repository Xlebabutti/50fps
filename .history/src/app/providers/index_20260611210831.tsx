"use client"

import { ThemeProvider } from "@/shared/theme-provider"
import { TooltipProvider } from "@/shared/ui/tooltip"
import { StrictMode } from "react"

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <StrictMode>
      <ThemeProvider>
        <TooltipProvider></TooltipProvider>
        <TooltipProvider>{children}</TooltipProvider>
      </ThemeProvider>
    </StrictMode>
  )
}
