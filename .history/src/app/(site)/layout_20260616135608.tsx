// import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar"

import { SidebarProvider, SidebarTrigger } from "@/shared/ui/sidebar"
import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar2"
import { AppWrapper } from "../app-wraper"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppWrapper sidebar={<AppSidebar />}>{children}</AppWrapper>
    </SidebarProvider>
  )
}
