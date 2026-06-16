"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/ui/sidebar"
import {
  ArrowBigDown,
  Blocks,
  Camera,
  DollarSign,
  FolderKanban,
  Plus,
  Radio,
  Settings,
  Users,
} from "lucide-react"
import Link from "next/link"
import { NavMain } from "./nav-main2"

const dataSidebar = {
  navStreams: [
    {
      title: "Трансляции",
      url: "/streams",
      match: "/streams",
      icon: Radio,
    },
    {
      title: "Сметы",
      url: "/estimate",
      match: "/estimate",
      icon: DollarSign,
    },
    {
      title: "Оборудование",
      url: "/equipment",
      match: "/equipment",
      icon: Camera,
    },
  ],
  navDevelopment: [
    {
      title: "Проекты",
      url: "/projects",
      match: "/projects",
      icon: FolderKanban,
    },
    {
      title: "Добавить проект",
      url: "/create-project",
      match: "/create-project",
      icon: Plus,
    },

    {
      title: "Персонал",
      url: "/staff",
      match: "/staff",
      icon: Users,
    },
  ],
  navSecondary: [
    {
      title: "Интеграции",
      url: "/integration",
      match: "/integration",
      icon: Blocks,
    },
    {
      title: "Настройки",
      url: "/settings",
      match: "/settings",
      icon: Settings,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader />

      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            className="data-[slot=sidebar-menu-button]:p-1.5!"
          >
            <Link href="/">
              <ArrowBigDown className="size-6!" />{" "}
              <span className="text-base font-semibold">50FPS</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>

      <SidebarContent>
        <NavMain items={dataSidebar.navStreams} label="Трансляции" />
        <NavMain items={dataSidebar.navDevelopment} label="Разработка" />
        <NavMain items={dataSidebar.navSecondary} label="Администрирование" />
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}
