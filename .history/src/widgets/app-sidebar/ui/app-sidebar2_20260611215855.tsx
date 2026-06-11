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
import { ArrowBigDown, FolderKanban, Plus, Radio, Settings } from "lucide-react"
import Link from "next/link"
import { NavMain } from "./nav-main2"

const dataSidebar = {
  navMain: [
    {
      title: "Трансляции",
      url: "/streams",
      match: "/streams",
      icon: Radio,
    },
    {
      title: "Создать трансляцию",
      url: "/create-stream",
      match: "/create-stream",
      icon: Plus,
    },
    {
      title: "Проекты",
      url: "/projects",
      match: "/projects",
      icon: FolderKanban,
    },
  ],
  navSecondary: [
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
        <NavMain items={dataSidebar.navMain} title="Стримы" />
        <NavMain items={dataSidebar.navSecondary} title="Администрирование" />
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}
