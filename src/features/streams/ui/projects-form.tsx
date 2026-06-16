// import { z } from "zod"

// export type Project = {
//   id: string
//   name: string
//   status: string
//   createdAt: Date
// }

// export type NewProject = Omit<Project, "id" | "createdAt"> & {
//   createdAt?: Date
// }

// export const projectSchema = z.object({
//   id: z.string().min(1),
//   name: z.string().min(1).max(128),
//   status: z.string(),
//   createdAt: z.date(),
// })

// export const insertProjectSchema = z.object({
//   name: z.string().min(1).max(128),
//   status: z.string().optional().default("active"),
// })

// export type ProjectFromZod = z.infer<typeof projectSchema>
// export type InsertProjectFromZod = z.infer<typeof insertProjectSchema>
