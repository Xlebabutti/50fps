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
  },
  {
    id: "2",
    name: "Top Dog",
    description:
      "лига кулачных боев, основанная в конце 2019 года Данилом «Регбистом» Алеевым. Промоушен превратил бои на голых кулаках из андеграундного интернет-феномена в легальный, признанный Минспортом РФ вид спорта.",
  },
  {
    id: "3",
    name: "КСТ",
    description: "какая-то дичь",
  },
]
