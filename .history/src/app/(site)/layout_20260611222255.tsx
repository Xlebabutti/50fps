// import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar"

import { SidebarProvider, SidebarTrigger } from "@/shared/ui/sidebar"
import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar2"
import { AppWrapper } from "../app-wraper"

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <div className="flex h-screen flex-1 overflow-hidden">
//       {/* <AppSidebar /> */}
//     </div>
//   )

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppWrapper sidebar={undefined} children={undefined}></AppWrapper>
      <AppSidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}
