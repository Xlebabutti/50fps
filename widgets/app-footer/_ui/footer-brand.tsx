"use client"

import { Send } from "lucide-react"

const socials = [{ label: "Telegram", href: "#", Icon: Send }]

export default function FooterBrand() {
  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <div className="flex items-baseline gap-3">
          <span className="font-sans text-3xl leading-none font-black tracking-tighter text-white uppercase">
            50fps
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#ff3b3b]/30 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-[#ff3b3b] uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff3b3b]" />
            LIVE
          </span>
        </div>
        <p className="font-mono text-[10px] tracking-[0.18em] text-[#4a4a52] uppercase">
          Production Studio
        </p>
      </div>

      <p className="max-w-xs font-sans text-sm leading-relaxed text-[#a0a0aa]">
        Профессиональная организация прямых трансляций, студийных съёмок и
        технического обеспечения мероприятий любого масштаба.
      </p>

      <div className="h-px w-12 bg-[#ff3b3b]/40" />

      <div className="flex flex-col gap-3">
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="group inline-flex w-fit items-center gap-2.5 font-mono text-xs tracking-widest text-[#6a6a72] uppercase transition-colors duration-300 hover:text-[#ff3b3b]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-white/8 bg-white/[0.02] transition-colors duration-300 group-hover:border-[#ff3b3b]/40">
              <Icon
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.5}
              />
            </span>
            {label}
          </a>
        ))}
      </div>
    </div>
  )
}
