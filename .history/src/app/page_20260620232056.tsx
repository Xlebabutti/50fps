"use client"

import { useEffect, useState } from "react"
import { io, Socket } from "socket.io-client"

type RaceStatusData = {
  lane: number
  meters: number // Дециметры (m * 10)
  pace: number
  spm: number
  watts: number
  time: number
  position: number
}

// 🏁 НАСТРОЙКА: Дистанция гонки в метрах (например, 5000м).
// Байдарки доплывут до правого края экрана точно на этой отметке.
const RACE_DISTANCE = 5000

const formatPace = (rawPace: number): string => {
  if (!rawPace) return "0:00"
  const totalSeconds = rawPace / 100
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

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

    socket.on("race:update", (payload: any) => {
      if (payload && payload.data) {
        setRows(payload.data)
        setGlobalTime(payload.time)
      }
    })

    return () => {
      socket.off("connect")
      socket.off("disconnect")
      socket.off("race:update")
      socket.disconnect()
    }
  }, [])

  // Сортируем по номеру дорожки, чтобы треки на воде не поменялись местами во время гребли
  const lanesOrdered = [...rows].sort((a, b) => a.lane - b.lane)

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 p-6">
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

      {/* 🚣 Визуализация гонки байдарек (Слева направо) */}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b bg-sky-500/10 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-sky-700 uppercase dark:text-sky-400">
            🚣 Live Water Stream
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            Finish Line: {RACE_DISTANCE}m
          </span>
        </div>

        {/* Водный трек со скроллом для 50 дорожек */}
        <div className="flex max-h-[450px] flex-col gap-3 overflow-y-auto bg-gradient-to-r from-sky-50/50 to-blue-50/30 p-4 dark:from-slate-900 dark:to-slate-950">
          {lanesOrdered.map((r) => {
            // Переводим дециметры бэкенда в чистые метры
            const currentMeters = r.meters / 10

            // ИСПРАВЛЕНО: Считаем прогресс лодки от 0% до 100% относительно ФИНИША гонки
            const progressPercent = Math.min(
              100,
              (currentMeters / RACE_DISTANCE) * 100
            )

            return (
              <div key={r.lane} className="group flex items-center gap-3">
                {/* Номер дорожки */}
                <div className="w-16 font-mono text-xs font-bold text-muted-foreground transition-colors group-hover:text-foreground">
                  L-{r.lane.toString().padStart(2, "0")}
                </div>

                {/* Водный канал */}
                <div className="relative h-8 flex-1 overflow-hidden rounded-md border border-blue-200/30 bg-blue-100/40 dark:border-slate-700/40 dark:bg-slate-800/50">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:50px_100%]" />

                  {/* Контейнер смещения лодки. Плавность за счет duration-1000 */}
                  <div
                    className="absolute top-0 bottom-0 flex items-center justify-end transition-all duration-1000 ease-out"
                    style={{
                      width: `${progressPercent}%`,
                      minWidth: "45px", // Чтобы лодку было видно на самом старте (при 0 метров)
                    }}
                  >
                    {/* Лодка */}
                    <div className="relative z-10 mr-1 flex items-center gap-1 rounded bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm dark:bg-sky-500">
                      <span>🚣</span>
                      <span className="rounded bg-black/20 px-1 font-mono">
                        #{r.position}
                      </span>
                    </div>

                    {/* След от лодки на воде */}
                    {progressPercent > 5 && (
                      <div className="absolute right-10 left-0 h-[2px] bg-gradient-to-l from-sky-400/50 via-sky-300/20 to-transparent dark:from-sky-500/30" />
                    )}
                  </div>
                </div>

                {/* Дистанция в метрах */}
                <div className="w-20 text-right font-mono text-xs font-semibold text-foreground">
                  {currentMeters.toFixed(0)}m
                </div>
              </div>
            )
          })}

          {rows.length === 0 && (
            <div className="p-12 text-center text-sm text-muted-foreground">
              Waiting for boat deployment...
            </div>
          )}
        </div>
      </div>

      {/* Лидерборд */}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="border-b bg-muted/40 p-5">
          <h2 className="text-sm font-semibold tracking-wide uppercase">
            Leaderboard Rankings
          </h2>
        </div>

        <div className="max-h-[400px] divide-y overflow-y-auto font-mono">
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
                <span
                  className={`w-6 text-center font-bold ${index < 3 ? "text-base text-amber-500" : "text-muted-foreground"}`}
                >
                  {r.position}
                </span>
                <span className="w-20 font-semibold">Lane {r.lane}</span>
                <span className="text-base font-bold text-foreground">
                  {(r.meters / 10).toFixed(1)}m
                </span>
              </div>

              <div className="flex gap-6 text-right text-muted-foreground">
                <span className="w-24">
                  <strong className="text-foreground">
                    {formatPace(r.pace)}
                  </strong>{" "}
                  /500m
                </span>
                <span className="w-16">
                  <strong className="text-foreground">{r.spm}</strong> spm
                </span>
                <span className="w-16">
                  <strong className="text-foreground">{r.watts}</strong> W
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
