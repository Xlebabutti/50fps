"use client"

import Link from "next/link"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/ui/sidebar"

import { LucideIcon } from "lucide-react"

interface INavMainProps {
  title: string
  url: string
  icon?: LucideIcon
  match?: string
  color?: "main" | "sub" | "default"
}

export function NavMain({ items }: { items: INavMainProps[] }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="px-3 text-xs tracking-wider text-muted-foreground/70 uppercase">
        Меню
      </SidebarGroupLabel>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => {
            // Определяем, активен ли пункт:
            // если указан match, сравниваем начало pathname с match,
            // иначе сравниваем точное совпадение с url
            const isActive = item.match
              ? pathname.startsWith(item.match)
              : pathname === item.url

            return (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  isActive={isActive}
                >
                  <Link href={item.url}>
                    {item.icon && <item.icon className="size-4" />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
