import { Layout } from "./_ui/layout"
import { Logo } from "./_ui/logo"
import { MainNav } from "./_ui/main-nav"

export function AppHeader({
  variant,
}: {
  variant: "auth" | "private" | "public"
}) {
  return <Layout logo={<Logo />} nav={<MainNav />} />
}
