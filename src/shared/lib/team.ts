export type Role = "staff" | "engineer" | "director" | "operator"

export type Person = {
  id: string
  name: string
  email: string
  imageURL?: string
  role: Role
  isStaff: boolean
}

export const roles = [
  { id: "all", label: "Все" },
  { id: "engineer", label: "Инженеры" },
  { id: "director", label: "Режиссёры" },
  { id: "operator", label: "Операторы" },
]

export const people: Person[] = [
  // --- ШТАТ ---
  {
    id: "001",
    name: "Козлов Вадим",
    email: "ivan@company.com",
    role: "staff",
    isStaff: true,
  },
  {
    id: "002",
    name: "Малахов Даня",
    email: "еуые@company.com",
    role: "staff",
    isStaff: true,
  },
  {
    id: "003",
    name: "Тёма",
    email: "еуые@company.com",
    role: "staff",
    isStaff: true,
  },
  {
    id: "004",
    name: "Мелкий Даня",
    email: "еуые@company.com",
    role: "staff",
    isStaff: true,
  },
  // --- РЕЖИССЁРЫ (5) ---
  ...Array.from({ length: 5 }, (_, i) => ({
    id: `D${i + 1}`,
    name: `Режиссёр ${i + 1}`,
    email: `director${i + 1}@company.com`,
    role: "director" as const,
    isStaff: false,
  })),

  // --- ИНЖЕНЕРЫ (15) ---
  ...Array.from({ length: 15 }, (_, i) => ({
    id: `E${i + 1}`,
    name: `Инженер ${i + 1}`,
    email: `engineer${i + 1}@company.com`,
    role: "engineer" as const,
    isStaff: false,
  })),

  // --- ОПЕРАТОРЫ (20) ---
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `O${i + 1}`,
    name: `Оператор ${i + 1}`,
    email: `operator${i + 1}@company.com`,
    role: "operator" as const,
    isStaff: false,
  })),
]
