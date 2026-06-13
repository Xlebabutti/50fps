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
    email: "ivan@mail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "2",
    name: "Top Dog",
    email: "petr@mail.com",
    role: "Employee",
    status: "Inactive",
  },
  {
    id: "3",
    code: "КСТ",
    email: "petr@mail.com",
    name: "Продюсер",
    status: "Inactive",
  },
]
