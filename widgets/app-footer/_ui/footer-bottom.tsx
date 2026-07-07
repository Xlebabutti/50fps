export default function FooterBottom() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-7 md:flex-row">
      <p className="font-mono text-[11px] tracking-[0.18em] text-[#505058] uppercase">
        © {currentYear} <span className="text-[#707078]">50fps</span> — Все
        права защищены.
      </p>

      <div className="flex items-center justify-center gap-6">
        <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#505058] uppercase">
          Москва, Россия ❤️
        </span>
      </div>
    </div>
  )
}
