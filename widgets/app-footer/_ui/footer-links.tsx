"use client"

const nav = [
  { label: "Подход", href: "#" },
  { label: "Услуги", href: "#" },
  { label: "Кейсы", href: "#" },
  { label: "Контакты", href: "#" },
]

const legal = [
  { label: "Политика конфиденциальности", href: "#" },
  { label: "Пользовательское соглашение", href: "#" },
]

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <a
        href={href}
        className="group flex items-center justify-between gap-4 border-b border-transparent py-1.5 font-sans text-sm text-[#909098] transition-colors duration-300 hover:border-[#ff3b3b]/10 hover:text-[#ff3b3b]"
      >
        <span className="tracking-wide">{label}</span>

        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 scale-50 rounded-full bg-[#ff3b3b] opacity-0 shadow-[0_0_6px_#ff3b3b] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
        />
      </a>
    </li>
  )
}

function LegalLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <a
        href={href}
        className="group flex items-center justify-between gap-4 py-1.5 font-sans text-sm leading-relaxed text-[#606068] transition-colors duration-300 hover:text-[#ff3b3b]"
      >
        <span className="tracking-wide">{label}</span>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 scale-50 rounded-full bg-[#ff3b3b] opacity-0 shadow-[0_0_5px_#ff3b3b] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
        />
      </a>
    </li>
  )
}

export default function FooterLinks() {
  return (
    <div className="grid grid-cols-2 gap-8">
      <div>
        <h4 className="mb-4 text-sm tracking-wider text-zinc-500 uppercase">
          Навигация
        </h4>
        <ul className="space-y-0.5">
          {nav.map((item) => (
            <NavLink key={item.label} {...item} />
          ))}
        </ul>
      </div>

      <div>
        <h4 className="mb-4 text-sm tracking-wider text-zinc-500 uppercase">
          Документы
        </h4>
        <ul className="space-y-0.5">
          {legal.map((item) => (
            <LegalLink key={item.label} {...item} />
          ))}
        </ul>

        <div className="mt-8 space-y-2">
          <h4 className="mb-4 text-sm tracking-wider text-zinc-500 uppercase">
            Контакты
          </h4>
          <a
            href="mailto:hello@50fps.ru"
            className="block font-mono text-sm tracking-wide text-[#909098] transition-colors duration-300 hover:text-[#ff3b3b]"
          >
            ak@50fps.ru
          </a>
          <a
            href="tel:+78001234567"
            className="block font-mono text-sm tracking-wide text-[#909098] transition-colors duration-300 hover:text-[#ff3b3b]"
          >
            +7 968 784 5695
          </a>
        </div>
      </div>
    </div>
  )
}
