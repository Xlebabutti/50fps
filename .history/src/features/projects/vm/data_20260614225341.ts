import { Project } from "../types"

export const data: Project[] = [
  {
    id: "proj_01",
    name: "Topd Dog",
    description: "Полное обновление UI/UX корпоративного сайта",
    status: "active",
    createdAt: new Date("2025-05-01T08:00:00Z"),
  },
  {
    id: "proj_02",
    name: "FSA",
    description: "Разработка нативного приложения для iOS и Android",
    status: "active",
    createdAt: new Date("2025-05-15T10:30:00Z"),
  },
  {
    id: "proj_03",
    name: "ErgRace",
    description:
      "Онлайн-платформа для проведения виртуальных соревнований по гребле",
    status: "inactive",
    createdAt: new Date("2025-04-20T14:00:00Z"),
  },
  {
    id: "proj_04",
    name: "Rusal",
    description: "Корпоративный портал для сотрудников алюминиевого холдинга",
    status: "archived",
    createdAt: new Date("2024-11-01T09:00:00Z"),
  },
]
