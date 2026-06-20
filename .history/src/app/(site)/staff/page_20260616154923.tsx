"use client"

import { useState } from "react"
import { people } from "@/shared/lib/people"
import { PersonCard } from "@/shared/components/PersonCard"
import { SearchBar } from "@/shared/components/SearchBar"
import { RoleFilter } from "@/shared/components/RoleFilter"

export default function PeoplePage() {
  const [search, setSearch] = useState("")
  const [role, setRole] = useState("all")

  // поиск
  const filtered = people.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase())

    const matchRole = role === "all" || p.role === role

    return matchSearch && matchRole
  })

  const staff = filtered.filter((p) => p.isStaff)
  const projectPeople = filtered.filter((p) => !p.isStaff)

  return (
    <div className="min-h-screen bg-black p-6">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Команда</h1>
        <p className="text-gray-400">Штат и специалисты для проектов</p>
      </div>

      {/* SEARCH + FILTER */}
      <div className="mb-6 space-y-4">
        <SearchBar value={search} onChange={setSearch} />
        <RoleFilter selected={role} onChange={setRole} />
      </div>

      {/* ШТАТ */}
      <div className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-white">Штат</h2>

        {staff.length === 0 ? (
          <div className="text-gray-500">Нет сотрудников</div>
        ) : (
          <div className="space-y-3">
            {staff.map((p) => (
              <PersonCard key={p.id} person={p} />
            ))}
          </div>
        )}
      </div>

      {/* ПРОЕКТНЫЕ */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">
          Специалисты для проектов
        </h2>

        {projectPeople.length === 0 ? (
          <div className="text-gray-500">Никого не найдено</div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projectPeople.map((p) => (
              <PersonCard key={p.id} person={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
