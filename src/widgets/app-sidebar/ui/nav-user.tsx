import {
  BarChart,
  Bell,
  HelpCircle,
  Home,
  Link,
  Plus,
  Radio,
  Settings,
  Store,
  Users2,
} from "lucide-react"

import { NavItem } from "./nav-item"
import type { Route } from "./route.interface"

export function NavUser() {
  const routes: Route[] = [
    {
      label: "Главная",
      href: "/",
      icon: Home,
    },
    {
      label: "Трансляции",
      href: "/streams",
      icon: Radio,
    },
    {
      label: "Создать трансляцию",
      href: "/create-stream",
      icon: Plus,
    },
    {
      label: "Библиотека",
      href: "/library",
      icon: Store,
    },
    {
      label: "Чат",
      href: "/chat",
      icon: Users2,
    },
    {
      label: "Аналитика",
      href: "/analytics",
      icon: BarChart,
    },
    {
      label: "Интеграции",
      href: "/integrations",
      icon: Link,
    },
    {
      label: "Поддержка",
      href: "/support",
      icon: HelpCircle,
    },
    {
      label: "Оповещения",
      href: "/notifications",
      icon: Bell,
    },
    {
      label: "Настройки",
      href: "/settings",
      icon: Settings,
    },
  ]

  return (
    <div className="space-y-2 px-2 pt-4 lg:pt-0">
      {routes.map((route, index) => (
        <NavItem key={index} route={route} />
      ))}
    </div>
  )
}
