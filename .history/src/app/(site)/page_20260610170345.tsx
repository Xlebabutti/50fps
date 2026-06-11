"use client"

import { usePathname } from "next/navigation"

import AuthorizedGuard from "@/features/auth/authorized-guard"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/shared/ui/sidebar"
import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar"
import { SearchInput } from "@/widgets/global-search-event"
import { SearchProvider } from "@/widgets/global-search-event/model/search-provider"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const segments = pathname.split("/").filter(Boolean)
  const showSearch = segments[0] === "events" && segments.length <= 2

  return (
    <AuthorizedGuard>
      <SidebarProvider>
        <SearchProvider>
          <div className="flex h-screen flex-1 overflow-hidden">
            <AppSidebar />

            <SidebarInset className="flex min-h-0 min-w-0 flex-1 flex-col">
              <SidebarTrigger />
              {showSearch && (
                <div className="flex shrink-0 items-center justify-end gap-2 p-2">
                  <SearchInput />
                </div>
              )}

              <div className="flex min-h-0 flex-1 flex-col">{children}</div>
            </SidebarInset>
          </div>
        </SearchProvider>
      </SidebarProvider>
    </AuthorizedGuard>
  )
}
