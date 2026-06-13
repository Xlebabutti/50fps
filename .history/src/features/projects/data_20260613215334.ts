export type Employee = {
  id: string
  name: string
  email: string
  role: "Admin" | "Manager" | "Employee"
  status: "Active" | "Inactive"
}

export const data: Employee[] = [
  {
    id: "1",
    name: "FSA",
    description: "asd",
  },
  {
    id: "2",
    name: "Top Dog",
    description: "asd",
  },
  {
    id: "3",
    name: "КСТ",
    description: "asd",
  },
]
