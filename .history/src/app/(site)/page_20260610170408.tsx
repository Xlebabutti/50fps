import { SidebarProvider } from "@/shared/components/ui/sidebar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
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
  )
}
