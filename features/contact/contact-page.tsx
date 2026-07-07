"use client"

import { useState } from "react"
import { ArrowRight, Phone } from "lucide-react"
import { Checkbox } from "@/shared/ui/base/checkbox"
import { Label } from "@/shared/ui/base/label"

const PHONE_NUMBER = "+7 968 784 5695"
const PHONE_RAW = "79991234567"
const TELEGRAM_URL = "https://t.me/artkstudio"
const TELEGRAM_HANDLE = "@artkstudio"

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

export default function ContactsSection() {
  const [name, setName] = useState("")
  const [contact, setContact] = useState("")
  const [isNameFocused, setIsNameFocused] = useState(false)
  const [isContactFocused, setIsContactFocused] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !contact.trim()) {
      setStatusMessage("Заполните все поля")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("https://50fps.ru/send-telegram.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          contact,
        }),
      })

      const data = await response.json()
      console.log("SERVER:", data)

      if (data.ok) {
        setIsSuccess(true)
        setStatusMessage("Отправлено 🚀")
        setName("")
        setContact("")
      } else {
        setIsSuccess(false)
        setStatusMessage("Ошибка: " + (data.description || data.error))
      }
    } catch (err) {
      console.error(err)
      setIsSuccess(false)
      setStatusMessage("Ошибка сети")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute top-0 left-1/2 h-px w-150 -translate-x-1/2 bg-linear-to-r from-transparent via-[#ff3b3b]/30 to-transparent" />

      <div className="relative z-10 container mx-auto px-6 lg:px-20">
        <div className="mb-20 flex flex-col items-center text-center">
          <span className="text-sm font-medium tracking-[0.3em] text-[#7a7a82] uppercase">
            Ваш первый ход
          </span>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#f0f0f0] uppercase md:text-6xl lg:text-8xl">
            Контакты
          </h2>
        </div>

        <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`tel:+${PHONE_RAW}`}
            className="group flex w-full items-center gap-4 rounded-2xl border border-[#2a2a2e] bg-[#0f0f11] px-6 py-4 transition-all duration-300 hover:border-[#ff3b3b]/60 hover:bg-[#ff3b3b]/5 sm:w-auto"
            aria-label="Позвонить"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2a2a2e] bg-[#1a1a1e] transition-all duration-300 group-hover:border-[#ff3b3b]/30 group-hover:bg-[#ff3b3b]/10">
              <Phone className="h-5 w-5 text-[#ff3b3b]" strokeWidth={2} />
            </div>
            <div className="flex flex-col">
              <span className="mb-1 font-mono text-[10px] leading-none tracking-[0.2em] text-[#5a5a62] uppercase">
                Позвонить
              </span>
              <span className="text-base font-semibold tracking-wide text-[#f0f0f0] transition-colors group-hover:text-white">
                {PHONE_NUMBER}
              </span>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-[#3a3a3e] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#ff3b3b] sm:ml-6" />
          </a>

          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center gap-4 rounded-2xl border border-[#2a2a2e] bg-[#0f0f11] px-6 py-4 transition-all duration-300 hover:border-[#2AABEE]/60 hover:bg-[#2AABEE]/5 sm:w-auto"
            aria-label="Написать в Telegram"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2a2a2e] bg-[#1a1a1e] transition-all duration-300 group-hover:border-[#2AABEE]/30 group-hover:bg-[#2AABEE]/10">
              <TelegramIcon className="h-5 w-5 text-[#2AABEE]" />
            </div>
            <div className="flex flex-col">
              <span className="mb-1 font-mono text-[10px] leading-none tracking-[0.2em] text-[#5a5a62] uppercase">
                Telegram
              </span>
              <span className="text-base font-semibold tracking-wide text-[#f0f0f0] transition-colors group-hover:text-white">
                {TELEGRAM_HANDLE}
              </span>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-[#3a3a3e] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#2AABEE] sm:ml-6" />
          </a>
        </div>

        {/* Divider */}
        <div className="mx-auto mb-16 flex max-w-xl items-center gap-6">
          <div className="h-px flex-1 bg-linear-to-r from-transparent to-[#2a2a2e]" />
          <span className="font-mono text-xs tracking-[0.3em] whitespace-nowrap text-[#3a3a3e] uppercase">
            или заполните форму
          </span>
          <div className="h-px flex-1 bg-linear-to-l from-transparent to-[#2a2a2e]" />
        </div>

        {/* Form — centered, max width */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-2xl flex-col gap-8"
        >
          {/* Name field */}
          <div className="relative">
            <label className="mb-3 block text-[10px] font-bold tracking-[0.3em] text-[#5a5a62] uppercase">
              Ваше имя
            </label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setIsNameFocused(true)}
                onBlur={() => setIsNameFocused(false)}
                placeholder="Илон Маск"
                className="w-full border-b bg-transparent pb-3 text-lg font-light text-[#f0f0f0] placeholder-[#2a2a2e] transition-colors focus:outline-none"
                style={{ borderColor: isNameFocused ? "#ff3b3b" : "#2a2a2e" }}
              />
            </div>
          </div>

          {/* Contact field */}
          <div className="relative">
            <label className="mb-3 block text-[10px] font-bold tracking-[0.3em] text-[#5a5a62] uppercase">
              Email или телефон
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              onFocus={() => setIsContactFocused(true)}
              onBlur={() => setIsContactFocused(false)}
              placeholder="mail@example.ru / +7 999 000 00 00"
              className="w-full border-b bg-transparent pb-3 text-lg font-light text-[#f0f0f0] placeholder-[#2a2a2e] transition-colors focus:outline-none"
              style={{ borderColor: isContactFocused ? "#ff3b3b" : "#2a2a2e" }}
            />
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col gap-4 pt-1">
            <div className="flex items-start gap-3">
              <Checkbox
                id="privacy"
                checked={privacyAccepted}
                onCheckedChange={(val) => setPrivacyAccepted(Boolean(val))}
                className="mt-0.5 border-[#3a3a3e] data-[state=checked]:border-[#ff3b3b] data-[state=checked]:bg-[#ff3b3b]"
              />
              <Label
                htmlFor="privacy"
                className="cursor-pointer text-sm leading-relaxed text-[#7a7a82] transition-colors hover:text-[#a0a0a8]"
              >
                Я согласен с{" "}
                <a
                  href="/privacy"
                  className="text-[#f0f0f0] underline decoration-[#3a3a3e] underline-offset-2 transition-colors hover:text-white hover:decoration-[#ff3b3b]"
                  onClick={(e) => e.stopPropagation()}
                >
                  политикой конфиденциальности
                </a>
              </Label>
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={termsAccepted}
                onCheckedChange={(val) => setTermsAccepted(Boolean(val))}
                className="mt-0.5 border-[#3a3a3e] data-[state=checked]:border-[#ff3b3b] data-[state=checked]:bg-[#ff3b3b]"
              />
              <Label
                htmlFor="terms"
                className="cursor-pointer text-sm leading-relaxed text-[#7a7a82] transition-colors hover:text-[#a0a0a8]"
              >
                Ознакомлен с{" "}
                <a
                  href="/terms"
                  className="text-[#f0f0f0] underline decoration-[#3a3a3e] underline-offset-2 transition-colors hover:text-white hover:decoration-[#ff3b3b]"
                  onClick={(e) => e.stopPropagation()}
                >
                  пользовательским соглашением
                </a>
              </Label>
            </div>
          </div>

          {/* Status message */}
          {statusMessage && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm transition-all ${
                isSuccess
                  ? "border-[#4ade80]/20 bg-[#4ade80]/5 text-[#4ade80]"
                  : "border-[#ff3b3b]/20 bg-[#ff3b3b]/5 text-[#ff3b3b]"
              }`}
            >
              {statusMessage}
            </div>
          )}

          {/* Submit */}
          <div className="flex items-center justify-end border-t border-[#1a1a1e] pt-6">
            <button
              type="submit"
              disabled={isLoading || !privacyAccepted || !termsAccepted}
              className="group flex cursor-pointer items-center gap-3 font-mono text-sm tracking-widest text-[#f0f0f0] uppercase transition-colors duration-300 hover:text-[#ff3b3b] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{isLoading ? "Отправка..." : "Сделать ход"}</span>

              <div className="rounded-full bg-white p-3 text-black transition-colors group-hover:bg-[#ff3b3b]">
                <ArrowRight
                  className="h-5 w-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0"
                  strokeWidth={2}
                />
              </div>
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
