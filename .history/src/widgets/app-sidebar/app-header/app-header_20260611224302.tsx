import Layout from "./ui/layout"
import Logo from "./ui/logo"
import MainNav from "./ui/main-nav"

export function AppHeader() {
  return (
    <>
      <Layout logo={<Logo />} nav={<MainNav />} />
    </>
  )
}
