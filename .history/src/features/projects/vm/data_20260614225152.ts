import { Project } from "../types"

export const data: Project[] = [
  {
    id: "proj_01",
    name: "Редизайн сайта",
    description: "Полное обновление UI/UX корпоративного сайта",
    status: "active",
    createdAt: new Date("2025-05-01T08:00:00Z"),
  },
  {
    id: "proj_02",
    name: "Мобильное приложение",
    description: "Разработка нативного приложения для iOS и Android",
    status: "active",
    createdAt: new Date("2025-05-15T10:30:00Z"),
  },
  {
    id: "proj_03",
    name: "Интеграция CRM",
    description: "Подключение и настройка CRM-системы к внутренним сервисам",
    status: "inactive",
    createdAt: new Date("2025-04-20T14:00:00Z"),
  },
  {
    id: "proj_04",
    name: "Старый лендинг",
    description: "Поддержка и деактивация устаревшего лендинга продукта",
    status: "archived",
    createdAt: new Date("2024-11-01T09:00:00Z"),
  },
  {
    id: "proj_05",
    name: "API для партнёров",
    description:
      "Создание публичного API для интеграции с партнёрскими системами",
    status: "active",
    createdAt: new Date("2025-06-01T12:00:00Z"),
  },
]
