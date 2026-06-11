"use client"

import { ThemeProvider } from "@/shared/theme-provider"
import { StrictMode } from "react"

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <StrictMode>
      <ThemeProvider>{children}</ThemeProvider>
    </StrictMode>
  )
}
