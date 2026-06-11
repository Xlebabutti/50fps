import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/ui/sidebar"
import { ArrowBigDown, BookOpen, CalendarDays, List } from "lucide-react"
import Link from "next/link"
import { NavMain } from "./nav-main2"
const dataNav = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Реестр",
      url: "/events",
      match: "/events",
      icon: List,
      color: "main",
    },
    {
      title: "График",
      url: "/timeline",
      match: "/timeline",
      icon: CalendarDays,
      color: "main",
    },
    {
      title: "Справочники",
      url: "/handbook/organizations",
      match: "/handbook",
      icon: BookOpen,
      color: "main",
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader />
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            className="data-[slot=sidebar-menu-button]:p-1.5!"
          >
            <Link href="/">
              <ArrowBigDown className="size-6" />
              <span className="text-base font-semibold">РУСАЛ_КНД</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarContent>
        <NavMain items={dataNav.navMain} />
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}
