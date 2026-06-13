import { ColumnDef } from "@tanstack/react-table"
import { Employee } from "./data"

interface IGetProjectsTableColumnsProps {}

export function getTasksTableColumns(): ColumnDef<Employee>[] {
  return [{}]
}
