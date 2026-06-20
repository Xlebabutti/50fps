"use client"

import { Input } from "@/shared/ui/input"
import { Search } from "lucide-react"

export function SearchBar({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="relative">
      <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Поиск по имени или почте..."
        className="border-gray-700 bg-gray-900 pl-10 text-white placeholder:text-gray-500"
      />
    </div>
  )
}
