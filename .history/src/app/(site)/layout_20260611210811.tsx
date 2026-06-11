import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen flex-1 overflow-hidden">
      {/* <AppSidebar /> */}
    </div>
  )
}
