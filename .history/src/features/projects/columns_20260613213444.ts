import { ColumnDef } from "@tanstack/react-table"
import { Employee } from "./data"

interface IGetProjectsTableColumnsProps {

}


export const columns: ColumnDef<Employee>[] {
return [
      {
      id: "select",
      header: ({ table }) => (
      ),
      cell: ({ row }) => (
        <Checkbox
          aria-label="Select row"
          className="translate-y-0.5"
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
        />
      ),
      enableHiding: false,
      enableSorting: false,
      size: 40,
    },

]

} 