import { Fragment } from "react/jsx-runtime"
import Layout from "./ui/layout"
import Logo from "./ui/logo"
import MainNav from "./ui/main-nav"

export function AppHeader() {
  return (
    <Fragment>
      <Layout logo={<Logo />} nav={<MainNav />} />
    </Fragment>
  )
}
