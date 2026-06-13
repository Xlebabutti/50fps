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
    name: "Козлов Вадим Юрьевич",
    email: "ivan@mail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "2",
    name: "Малахов Даниил Сергеевич",
    email: "petr@mail.com",
    role: "Employee",
    status: "Inactive",
  },
  {
    id: "3",
    name: "Артём",
    email: "petr@mail.com",
    role: "Продюсер",
    status: "Inactive",
  },
]
