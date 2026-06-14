import { Project } from "../types"

export const data: Project[] = [
  {
    id: "proj_01",
    name: "Редизайн сайта",
    description:
    status: "active",
    createdAt: new Date("2025-05-01T08:00:00Z"),
  },
  {
    id: "proj_02",
    name: "Мобильное приложение",
    status: "active",
    createdAt: new Date("2025-05-15T10:30:00Z"),
  },
  {
    id: "proj_03",
    name: "Интеграция CRM",
    status: "inactive",
    createdAt: new Date("2025-04-20T14:00:00Z"),
  },
  {
    id: "proj_04",
    name: "Старый лендинг",
    status: "archived",
    createdAt: new Date("2024-11-01T09:00:00Z"),
  },
  {
    id: "proj_05",
    name: "API для партнёров",
    status: "active",
    createdAt: new Date("2025-06-01T12:00:00Z"),
  },
]
