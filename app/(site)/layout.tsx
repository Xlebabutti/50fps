import { AppFooter } from "@/widgets/app-footer/app-footer"
import { AppHeader } from "@/widgets/app-header/app-header"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <AppHeader variant="public" />
      <main className="flex-1 overflow-x-hidden">{children}</main>
      <AppFooter />
    </>
  )
}
