import { LogoIcon } from "@/shared/ui/custom/logo-icon"
import Link from "next/link"

export function Logo() {
  return (
    <Link className="flex items-center space-x-2" href="/">
      <LogoIcon className="h-12 w-12" />
    </Link>
  )
}
