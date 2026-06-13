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
    code: "Козлов Вадим Юрьевич",
    email: "ivan@mail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "2",
    code: "Малахов Даниил Сергеевич",
    email: "petr@mail.com",
    role: "Employee",
    status: "Inactive",
  },
  {
    id: "3",
    code: "Артём",
    email: "petr@mail.com",
    role: "Продюсер",
    status: "Inactive",
  },
]
