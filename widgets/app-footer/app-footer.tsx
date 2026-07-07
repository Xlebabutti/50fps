import FooterBrand from "./_ui/footer-brand"
import FooterLinks from "./_ui/footer-links"
import FooterLiveStats from "./_ui/footer-live-stats"
import FooterBottom from "./_ui/footer-bottom"

export function AppFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      <div className="pointer-events-none absolute -bottom-60 -left-60 h-192 w-3xl rounded-full bg-[#ff3b3b]/5 blur-[180px]" />
      <div className="pointer-events-none absolute -top-40 -right-40 h-144 w-xl rounded-full bg-[#ff3b3b]/3 blur-[160px]" />

      <div className="pointer-events-none absolute inset-0 flex items-end justify-end overflow-hidden pr-4 pb-8 select-none">
        <span className="font-sans text-[22vw] leading-none font-black tracking-tighter text-white/[0.018] uppercase">
          50FPS
        </span>
      </div>

      <div className="absolute top-0 right-0 left-0 h-px bg-linear-to-r from-transparent via-[#ff3b3b]/40 to-transparent" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.4) 2px, rgba(255,255,255,0.4) 3px)",
          backgroundSize: "100% 3px",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <FooterBrand />
          </div>
          <div className="lg:col-span-4">
            <FooterLinks />
          </div>
          <div className="lg:col-span-4">
            <FooterLiveStats />
          </div>
        </div>

        <FooterBottom />
      </div>

      <div className="pointer-events-none absolute bottom-16 left-8 h-40 w-40 rounded-full border border-[#ff3b3b]/6" />
      <div className="pointer-events-none absolute bottom-8 left-16 h-16 w-16 rounded-full border border-[#ff3b3b]/10" />
    </footer>
  )
}
