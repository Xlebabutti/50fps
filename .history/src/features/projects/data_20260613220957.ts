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
    description:
      "профессиональный российский турнир-Гран-при по джиу-джитсу и грэпплингу",
    status: "турнир 43",
  },
  {
    id: "2",
    name: "Top Dog",
    description:
      "лига кулачных боев, основанная в конце 2019 года Данилом «Регбистом» Алеевым",
    status: "турнир 43",
  },

  {
    id: "3",
    name: "КСТ",
    description: "какая-то дичь",
    status: "скоро",
  },
]
