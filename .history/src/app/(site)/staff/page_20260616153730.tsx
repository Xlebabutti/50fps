"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  people,
  teams,
  isPersonWorking,
  getTeamById,
  type Person,
} from "@/lib/people"
import {
  Search,
  Users,
  Grid3X3,
  List,
  Filter,
  Mail,
  Clock,
  Moon,
  ChevronDown,
} from "lucide-react"

type ViewMode = "list" | "grid" | "teams"

export default function PeoplePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<ViewMode>("list")
  const [selectedTeam, setSelectedTeam] = useState<string>("all")

  // Filter people based on search query and selected team
  const filteredPeople = people.filter((person) => {
    const matchesSearch =
      person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTeam = selectedTeam === "all" || person.team === selectedTeam
    return matchesSearch && matchesTeam
  })

  // Group people by teams for team view
  const peopleByTeams = teams.reduce(
    (acc, team) => {
      acc[team.id] = filteredPeople.filter((person) => person.team === team.id)
      return acc
    },
    {} as Record<string, Person[]>
  )

  const PersonCard = ({
    person,
    compact = false,
  }: {
    person: Person
    compact?: boolean
  }) => {
    const team = getTeamById(person.team)
    const isWorking = isPersonWorking(person)

    return (
      <Card className="border-gray-200 bg-white transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
        <CardContent className={`${compact ? "p-4" : "p-6"}`}>
          <div className="flex items-start space-x-4">
            <div className="relative">
              <Avatar className={`${compact ? "h-10 w-10" : "h-12 w-12"}`}>
                <AvatarImage src={person.imageURL || "/placeholder.svg"} />
                <AvatarFallback className="bg-gray-200 text-gray-900 dark:bg-gray-600 dark:text-white">
                  {person.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              {!isWorking && (
                <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-gray-100 dark:border-gray-800 dark:bg-gray-700">
                  <Moon className="h-3 w-3 text-gray-600 dark:text-gray-400" />
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3
                  className={`${compact ? "text-sm" : "text-base"} truncate font-semibold text-gray-900 dark:text-white`}
                >
                  {person.name}
                </h3>
                {team && (
                  <Badge className={`${team.color} text-xs`}>{team.name}</Badge>
                )}
              </div>
              <div className="mt-1 space-y-1">
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <Mail className="mr-1 h-3 w-3" />
                  <span className="truncate">{person.email}</span>
                </div>
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>
                    {person.workingHours.start} - {person.workingHours.end}{" "}
                    {person.workingHours.timezone}
                  </span>
                  {isWorking ? (
                    <span className="ml-2 text-green-600 dark:text-green-400">
                      • Online
                    </span>
                  ) : (
                    <span className="ml-2 text-gray-400 dark:text-gray-500">
                      • Offline
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const ListView = () => (
    <div className="space-y-4">
      {filteredPeople.map((person) => (
        <PersonCard key={person.id} person={person} />
      ))}
    </div>
  )

  const GridView = () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {filteredPeople.map((person) => (
        <PersonCard key={person.id} person={person} compact />
      ))}
    </div>
  )

  const TeamsView = () => (
    <div className="space-y-6">
      {teams.map((team) => {
        const teamPeople = peopleByTeams[team.id]
        if (teamPeople.length === 0) return null

        return (
          <div key={team.id}>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {team.name}
                </h3>
                <Badge className={team.color}>
                  {teamPeople.length} member{teamPeople.length !== 1 ? "s" : ""}
                </Badge>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {teamPeople.map((person) => (
                <PersonCard key={person.id} person={person} compact />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
          People
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your team members and view their availability
        </p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400 dark:text-gray-500" />
            <Input
              placeholder="Search people by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-gray-300 bg-white pl-10 text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Team Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="border-gray-300 bg-transparent text-gray-700 dark:border-gray-600 dark:text-gray-300"
              >
                <Filter className="mr-2 h-4 w-4" />
                {selectedTeam === "all"
                  ? "All Teams"
                  : getTeamById(selectedTeam)?.name}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
              <DropdownMenuItem
                onClick={() => setSelectedTeam("all")}
                className="text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
              >
                All Teams
              </DropdownMenuItem>
              {teams.map((team) => (
                <DropdownMenuItem
                  key={team.id}
                  onClick={() => setSelectedTeam(team.id)}
                  className="text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                >
                  {team.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* View Mode Toggle */}
          <div className="flex items-center rounded-lg border border-gray-300 bg-white p-1 dark:border-gray-600 dark:bg-gray-800">
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="h-8 px-3"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="h-8 px-3"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "teams" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("teams")}
              className="h-8 px-3"
            >
              <Users className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredPeople.length} of {people.length} people
          {selectedTeam !== "all" && ` in ${getTeamById(selectedTeam)?.name}`}
        </p>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {filteredPeople.length === 0 ? (
          <div className="py-12 text-center">
            <Users className="mx-auto mb-4 h-12 w-12 text-gray-400 dark:text-gray-500" />
            <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
              No people found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <>
            {viewMode === "list" && <ListView />}
            {viewMode === "grid" && <GridView />}
            {viewMode === "teams" && <TeamsView />}
          </>
        )}
      </div>
    </div>
  )
}
