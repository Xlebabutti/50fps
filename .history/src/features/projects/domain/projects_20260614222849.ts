import { z } from "zod"

// Тип для строки из БД (select)
export type Project = {
  id: string
  name: string
  status: string // или конкретный enum: "active" | "inactive" | "archived"
  createdAt: Date
}

// Тип для вставки (без авто-генерируемых полей id и createdAt)
export type NewProject = Omit<Project, "id" | "createdAt"> & {
  createdAt?: Date // обычно задаётся базой, но можно разрешить
}

// Zod-схема для полного объекта (валидация ответа от БД)
export const projectSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(128),
  status: z.string(), // замени на z.enum(["active","inactive","archived"]) если нужны строгие значения
  createdAt: z.date(), // если приходит как строка ISO, используй z.coerce.date()
})

// Zod-схема для создания (id не передаём, createdAt необязателен)
export const insertProjectSchema = z.object({
  name: z.string().min(1).max(128),
  status: z.string().optional().default("active"),
})

// Пример вывода типа из схемы (для полной совместимости)
export type ProjectFromZod = z.infer<typeof projectSchema>
export type InsertProjectFromZod = z.infer<typeof insertProjectSchema>
