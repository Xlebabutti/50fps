"use client"

import { useEffect, useState } from "react"
import { io, Socket } from "socket.io-client"

type RaceStatusData = {
  lane: number
  meters: number // Дециметры (m * 10)
  pace: number // Сотые доли сек (sec * 100)
  spm: number
  watts: number
  time: number // Сотые доли сек (sec * 100)
  position: number
}

// Хелпер для темпа (10100 -> "1:41")
const formatPace = (rawPace: number): string => {
  if (!rawPace) return "0:00"
  const totalSeconds = rawPace / 100
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

// Хелпер для времени гонки (42500 -> "07:05")
const formatRaceTime = (rawTime: number): string => {
  if (!rawTime) return "00:00"
  const totalSeconds = rawTime / 100
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
}

export default function Page() {
  const [rows, setRows] = useState<RaceStatusData[]>([])
  const [globalTime, setGlobalTime] = useState<number>(0)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    // Подключаемся к вашему Socket.io инстансу
    const socket: Socket = io("http://localhost:4000", {
      transports: ["websocket"],
    })

    socket.on("connect", () => {
      console.log("🟢 connected to race server")
      setIsConnected(true)
    })

    socket.on("disconnect", () => {
      setIsConnected(false)
    })

    // 🔥 ИСПРАВЛЕНО: Слушаем точное имя события "race:update"
    socket.on("race:update", (payload: any) => {
      // Подстраиваемся под ваш формат лога: payload.race_data.data и payload.race_data.time
      const raceData = payload?.race_data
      console.log(payload)
      if (raceData && raceData.data) {
        setRows(raceData.data)
        setGlobalTime(raceData.time)
      }
    })

    return () => {
      socket.off("connect")
      socket.off("disconnect")
      socket.off("race:update")
      socket.disconnect()
    }
  }, [])

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 p-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Live Race Dashboard
          </h1>
          <div className="mt-1 flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${isConnected ? "animate-pulse bg-emerald-500" : "bg-rose-500"}`}
            />
            <p className="text-xs text-muted-foreground">
              {isConnected
                ? "Connected to Fleet Service"
                : "Connecting to server..."}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">
            Race Time
          </p>
          <p className="font-mono text-3xl font-bold text-emerald-600">
            {formatRaceTime(globalTime)}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">
            Active Athletes
          </p>
          <p className="mt-2 text-3xl font-bold">{rows.length}</p>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Leader</p>
          <p className="mt-2 text-3xl font-bold text-amber-500">
            {rows[0] ? `Lane ${rows[0].lane}` : "-"}
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">
            Total Fleet Distance
          </p>
          <p className="mt-2 text-3xl font-bold">
            {(rows.reduce((sum, r) => sum + (r.meters || 0), 0) / 10).toFixed(
              0
            )}{" "}
            m
          </p>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b bg-muted/40 p-5">
          <h2 className="text-sm font-semibold tracking-wide uppercase">
            Live Leaderboard
          </h2>
          {rows.length > 0 && (
            <span className="animate-pulse rounded-full bg-emerald-500/10 px-2 py-1 font-mono text-xs font-medium text-emerald-600">
              Live Updates Active
            </span>
          )}
        </div>

        <div className="max-h-[600px] divide-y overflow-y-auto font-mono">
          {rows.map((r, index) => (
            <div
              key={r.lane}
              className={`flex items-center justify-between p-4 text-sm transition-colors ${
                index === 0
                  ? "bg-emerald-50/40 dark:bg-emerald-950/10"
                  : "hover:bg-muted/30"
              }`}
            >
              <div className="flex items-center gap-6">
                {/* Место на лидерборде */}
                <span
                  className={`w-6 text-center font-bold ${index < 3 ? "text-base text-amber-500" : "text-muted-foreground"}`}
                >
                  {r.position}
                </span>
                {/* Дорожка */}
                <span className="w-20 font-semibold">Lane {r.lane}</span>
                {/* Метры (сдвигаем запятую) */}
                <span className="text-base font-bold text-foreground">
                  {(r.meters / 10).toFixed(1)}m
                </span>
              </div>

              <div className="flex gap-6 text-right text-muted-foreground">
                {/* Расшифрованный темп */}
                <span className="w-24">
                  <strong className="text-foreground">
                    {formatPace(r.pace)}
                  </strong>{" "}
                  /500m
                </span>
                {/* SPM */}
                <span className="w-16">
                  <strong className="text-foreground">{r.spm}</strong> spm
                </span>
                {/* Ватты */}
                <span className="w-16">
                  <strong className="text-foreground">{r.watts}</strong> W
                </span>
              </div>
            </div>
          ))}

          {rows.length === 0 && (
            <div className="animate-pulse p-12 text-center text-muted-foreground">
              Waiting for fleet data stream from event "race:update"...
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
