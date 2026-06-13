import { columns } from "@/features/projects/columns"
import { data } from "@/features/projects/data"
import { DataTable } from "@/features/projects/projects-table"

export default function Page() {
  return (
    <div className="flex">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
