import { ColumnDef } from "@tanstack/react-table"
import { Employee } from "./data"

export const columns: ColumnDef<Employee>[] = [
  {
    accessorKey: "name",
    header: "Имя",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Роль",
  },
  {
    accessorKey: "status",
    header: "Статус",
  },
]
