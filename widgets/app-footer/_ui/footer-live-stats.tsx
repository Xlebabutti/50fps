"use client"

import { Radio, Users, Camera, Zap } from "lucide-react"

const stats = [
  { Icon: Radio, value: "200+", label: "Эфиров проведено" },
  { Icon: Users, value: "1М+", label: "Зрителей охвачено" },
  { Icon: Camera, value: "50+", label: "Партнёров" },
  { Icon: Zap, value: "24/7", label: "Техподдержка" },
]

export default function FooterLiveStats() {
  return (
    <div className="space-y-6">
      <h4 className="mb-4 text-sm tracking-wider text-zinc-500 uppercase">
        В цифрах
      </h4>

      <div className="grid grid-cols-2 gap-4">
        {stats.map(({ Icon, value, label }) => (
          <div
            key={label}
            className="group relative flex flex-col gap-2 rounded-sm border border-white/[0.06] bg-white/[0.02] p-4 transition-all duration-400 hover:border-[#ff3b3b]/20 hover:bg-[#ff3b3b]/[0.03]"
          >
            {/* Icon */}
            <Icon
              className="h-3.5 w-3.5 text-[#ff3b3b]/70 transition-colors duration-300 group-hover:text-[#ff3b3b]"
              strokeWidth={1.5}
            />

            {/* Value */}
            <span className="font-sans text-2xl leading-none font-black tracking-tight text-white">
              {value}
            </span>

            {/* Label — improved contrast */}
            <span className="font-mono text-[11px] leading-tight text-[#7a7a82] transition-colors duration-300 group-hover:text-[#a0a0aa]">
              {label}
            </span>

            {/* Corner accent */}
            <span className="absolute top-2 right-2 h-1 w-1 rounded-full bg-[#ff3b3b]/30 transition-colors duration-300 group-hover:bg-[#ff3b3b]" />
          </div>
        ))}
      </div>
    </div>
  )
}
