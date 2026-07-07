export function BackgroundVideo() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <iframe
        src="https://player.vimeo.com/video/1178452023?background=1"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[56.25vw] min-h-full w-[177.77vh] min-w-full -translate-x-1/2 -translate-y-1/2"
        allow="autoplay; fullscreen; picture-in-picture"
        title="Background Video"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/90 to-transparent" />
    </div>
  )
}
