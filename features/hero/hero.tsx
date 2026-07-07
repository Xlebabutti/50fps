import { BackgroundVideo } from "@/app/(site)/background-video"

export const HeroPage = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <BackgroundVideo />

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute top-1/2 left-6 z-10 hidden -translate-y-1/2 md:block">
        <div className="rotate-180 text-xl font-light tracking-[0.3em] text-white/60 [text-shadow:0_2px_8px_rgba(0,0,0,0.6)] [writing-mode:vertical-rl]">
          4K ProRes 422 HQ
        </div>
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
        <h1 className="text-center text-7xl font-black tracking-tighter md:text-8xl lg:text-9xl">
          <span className="bg-linear-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent [text-shadow:0_0_30px_rgba(255,255,255,0.8)]">
            ON AIR
          </span>
        </h1>
        <p className="mt-4 text-[22px] tracking-widest text-white/80 [text-shadow:0_2px_10px_rgba(0,0,0,0.5)]">
          Внимание, эфир!
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-8 text-xl tracking-widest text-white/80 [text-shadow:0_2px_4px_rgba(0,0,0,0.5)]">
        <span>3840×2160</span>
        <span>1/250</span>
        <span>F3.5</span>
        <span>ISO800</span>
      </div>
    </section>
  )
}
