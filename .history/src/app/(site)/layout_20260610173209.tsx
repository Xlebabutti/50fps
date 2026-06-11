import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/shared/ui/sidebar"
import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="flex h-screen flex-1 overflow-hidden">
        <AppSidebar />
        <SidebarInset className="flex min-h-0 min-w-0 flex-1 flex-col">
          <SidebarTrigger />

          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
