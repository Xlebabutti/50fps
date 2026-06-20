"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { Card } from "@/shared/ui/card"
import { Person } from "@/shared/lib/people"

export function PersonCard({ person }: { person: Person }) {
  return (
    <Card className="border-gray-800 bg-gray-900 p-4 transition hover:bg-gray-800">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={person.imageURL} />
          <AvatarFallback>{person.name[0]}</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="font-medium text-white">{person.name}</div>

          <div className="text-sm text-gray-400">{person.email}</div>
        </div>

        <div className="text-xs text-gray-500">#{person.id}</div>
      </div>
    </Card>
  )
}
