import { Button } from "@/shared/ui/base/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/shared/ui/base/sheet"
import { Menu } from "lucide-react"
import { SignInButton } from "./sign-in-button"

export function Layout({
  nav,
  logo,
  actions,
}: {
  nav?: React.ReactNode
  logo?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 mx-auto w-full bg-black/20 backdrop-blur-[28px]">
      <div className="flex h-22 items-center justify-between px-8">
        <div className="mr-2 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader className="mb-5 border-b pb-5">{logo}</SheetHeader>
              {nav}
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex">
          <div className="mr-6 hidden md:flex">{logo}</div>
        </div>
        <div className="flex items-center">
          <div className="hidden md:flex">{nav}</div>
        </div>
        <div className="flex items-center justify-end gap-1">
          <div>{actions}</div>
          <SignInButton />
        </div>
      </div>
    </header>
  )
}
