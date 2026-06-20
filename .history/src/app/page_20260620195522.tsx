"use client"

import { useEffect, useState } from "react"
import { io } from "socket.io-client"

const socket = io("http://localhost:4000")

type Erg = {
  lane: number
  meters: number
  pace: number
  spm: number
  watts: number
  time: number
}

export default function Page() {
  const [rows, setRows] = useState<Erg[]>([])

  useEffect(() => {
    socket.on("connect", () => {
      console.log("🟢 connected to race server")
    })

    socket.on("race:update", (payload) => {
      const d = payload?.race_data?.data?.[0]
      if (!d) return

      setRows((prev) => {
        const filtered = prev.filter((r) => r.lane !== d.lane)
        const updated = [...filtered, d]

        // сортировка по метрам (лидерборд)
        return updated.sort((a, b) => b.meters - a.meters)
      })
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Live Race Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time Concept2 simulation
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Active Athletes</p>
          <p className="mt-2 text-2xl font-semibold">{rows.length}</p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Leader</p>
          <p className="mt-2 text-2xl font-semibold">{rows[0]?.lane ?? "-"}</p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total Meters</p>
          <p className="mt-2 text-2xl font-semibold">
            {rows.reduce((sum, r) => sum + r.meters, 0).toFixed(0)}
          </p>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="rounded-xl border bg-card">
        <div className="border-b p-5">
          <h2 className="text-sm font-medium">Live Leaderboard</h2>
        </div>

        <div className="divide-y">
          {rows.map((r) => (
            <div
              key={r.lane}
              className="flex items-center justify-between p-4 text-sm"
            >
              <div className="flex gap-4">
                <span className="font-medium">Lane {r.lane}</span>
                <span className="text-muted-foreground">{r.meters}m</span>
              </div>

              <div className="flex gap-4 text-muted-foreground">
                <span>{r.pace} pace</span>
                <span>{r.spm} spm</span>
                <span>{r.watts}W</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
