"use client"

import { useEffect, useState } from "react"
import { io } from "socket.io-client"

// Подключаемся к бэкенду (убедитесь, что порт совпадает с env.PORT сервера)
const socket = io("http://localhost:4000", {
  autoConnect: true,
})

// Применяем созданные TS-интерфейсы
type RaceStatusData = {
  lane: number
  meters: number // Приходит в дециметрах (m * 10)
  pace: number // Приходит в сотых долях сек (sec * 100)
  spm: number
  watts: number
  time: number // Приходит в сотых долях сек (sec * 100)
  position: number
}

// Хелпер для форматирования темпа (секунды -> MM:SS)
const formatPace = (rawPace: number): string => {
  if (!rawPace) return "0:00"
  const totalSeconds = rawPace / 100 // Переводим сотые доли в чистые секунды
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

// Хелпер для форматирования общего времени гонки (сотые доли -> MM:SS)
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

  useEffect(() => {
    socket.on("connect", () => {
      console.log("🟢 connected to race server")
    })

    // Слушаем агрегированное событие от старта нашей архитектуры
    socket.on(
      "race_data",
      (payload: { data: RaceStatusData[]; time: number }) => {
        if (!payload) return

        // Бэкенд уже присылает отсортированный массив по позициям
        setRows(payload.data)
        setGlobalTime(payload.time)
      }
    )

    return () => {
      socket.off("connect")
      socket.off("race_data")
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
          <p className="text-sm text-muted-foreground">
            Real-time Concept2 Fleet Simulation (50 Lanes)
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">
            Race Time
          </p>
          <p className="font-mono text-3xl font-bold text-primary">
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
          <p className="mt-2 text-3xl font-bold text-emerald-600">
            {rows[0] ? `Lane ${rows[0].lane}` : "-"}
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">
            Total Fleet Distance
          </p>
          <p className="mt-2 text-3xl font-bold">
            {/* Делим на 10, так как бэкенд шлет дециметры */}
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
          <span className="animate-pulse rounded-full bg-primary/10 px-2 py-1 font-mono text-xs text-primary">
            Live Update
          </span>
        </div>

        {/* Скроллируемый контейнер для 50 дорожек */}
        <div className="max-h-[500px] divide-y overflow-y-auto font-mono">
          {rows.map((r, index) => (
            <div
              key={r.lane}
              className={`flex items-center justify-between p-4 text-sm transition-colors ${
                index === 0
                  ? "bg-emerald-50/50 dark:bg-emerald-950/20"
                  : "hover:bg-muted/30"
              }`}
            >
              <div className="flex items-center gap-6">
                {/* Место */}
                <span
                  className={`w-6 text-center font-bold ${index < 3 ? "text-base text-amber-500" : "text-muted-foreground"}`}
                >
                  {index + 1}
                </span>
                {/* Номер дорожки */}
                <span className="w-20 font-semibold">Lane {r.lane}</span>
                {/* Метры (деленные на 10) */}
                <span className="font-bold text-foreground">
                  {(r.meters / 10).toFixed(1)}m
                </span>
              </div>

              <div className="flex gap-6 text-right text-muted-foreground">
                {/* Темп (форматированный) */}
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
            <div className="p-8 text-center text-muted-foreground">
              Waiting for fleet data stream...
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
