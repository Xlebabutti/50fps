"use client"

import { roles } from "@/shared/lib/people"

export function RoleFilter({
  selected,
  onChange,
}: {
  selected: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {roles.map((role) => (
        <button
          key={role.id}
          onClick={() => onChange(role.id)}
          className={`rounded-md border px-3 py-1 text-sm transition ${
            selected === role.id
              ? "border-white bg-white text-black"
              : "border-gray-700 bg-gray-900 text-gray-400 hover:bg-gray-800"
          } `}
        >
          {role.label}
        </button>
      ))}
    </div>
  )
}
