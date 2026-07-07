"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

export default function FooterNewsletter() {
  const [email, setEmail] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // логика подписки
    console.log("Subscribe:", email)
  }

  return (
    <div className="space-y-4">
      <h4 className="font-mono text-xs tracking-widest text-[#5a5a62] uppercase">
        Рассылка
      </h4>
      <p className="text-sm leading-relaxed text-[#7a7a82]">
        Будьте в курсе новых проектов и технических возможностей
      </p>

      <form onSubmit={handleSubmit} className="relative mt-4">
        <div
          className="absolute top-0 right-0 left-0 h-[2px] transition-colors duration-300"
          style={{ backgroundColor: isFocused ? "#ff3b3b" : "#2a2a2e" }}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Ваш email"
          className="w-full border-b border-[#3a3a3e] bg-transparent py-3 pr-12 text-sm text-white placeholder-[#5a5a62] focus:outline-none"
        />
        <button
          type="submit"
          className="absolute right-0 bottom-3 p-1 text-[#5a5a62] transition-colors hover:text-[#ff3b3b]"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </form>

      {/* Маленький текст */}
      <p className="font-mono text-[10px] text-[#5a5a62]">
        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
      </p>
    </div>
  )
}
