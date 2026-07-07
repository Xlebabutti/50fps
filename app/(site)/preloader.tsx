"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import gsap from "gsap"

interface PageLoaderProps {
  loadText?: string
  onLoaded?: () => void
}

const PageLoader: React.FC<PageLoaderProps> = ({
  loadText = "50FPS",
  onLoaded,
}) => {
  const loaderRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const loadingRef = useRef<HTMLDivElement>(null)
  const digitSpansRef = useRef<(HTMLSpanElement | null)[]>([])

  const [isHidden, setIsHidden] = useState(false)

  const loopTlRef = useRef<gsap.core.Timeline | null>(null)
  const resourcesLoadedRef = useRef(false)
  const exitingRef = useRef(false)

  // финал
  const startFinalAnimation = useCallback(() => {
    if (exitingRef.current) return
    exitingRef.current = true

    loopTlRef.current?.kill()

    const tl = gsap.timeline({
      onComplete: () => {
        setIsHidden(true)
        onLoaded?.()
      },
    })

    // скрываем LOADING
    tl.to(digitSpansRef.current, {
      opacity: 0,
      duration: 0.2,
    })

    // возвращаем 50FPS в центр
    tl.to(
      titleRef.current,
      {
        x: "0%",
        duration: 0.6,
        ease: "power2.inOut",
      },
      "<"
    )

    // уводим экран
    // tl.to(loaderRef.current, {
    //   y: "-100%",
    //   duration: 0.8,
    //   ease: "power2.inOut",
    //   delay: 0.2,
    // })
  }, [onLoaded])

  // safety таймер
  useEffect(() => {
    const t = setTimeout(() => {
      resourcesLoadedRef.current = true
    }, 6000)

    return () => clearTimeout(t)
  }, [])

  // основная анимация
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(digitSpansRef.current, { opacity: 0, x: 40 })
      gsap.set(titleRef.current, { x: 0 })
      gsap.set(loadingRef.current, { opacity: 0 })

      const tl = gsap.timeline()

      // 1. сразу видно 50FPS (он уже по центру)

      // 2. сдвиг влево
      tl.to(titleRef.current, {
        x: "-50%",
        duration: 0.6,
        ease: "power2.inOut",
        delay: 0.5,
      })

      // 3. показываем LOADING
      tl.to(
        loadingRef.current,
        {
          opacity: 1,
          duration: 0.2,
        },
        "<"
      )

      // 4. цикл LOADING
      tl.add(() => {
        loopTlRef.current = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.2,
          onRepeat: () => {
            if (resourcesLoadedRef.current) {
              startFinalAnimation()
            }
          },
        })

        loopTlRef.current
          .to(digitSpansRef.current, {
            opacity: 1,
            x: 0,
            duration: 0.4,
            stagger: 0.1,
          })
          .to(digitSpansRef.current, {
            opacity: 0,
            duration: 0.3,
            delay: 0.3,
          })
      })
    }, loaderRef)

    return () => ctx.revert()
  }, [startFinalAnimation])

  if (isHidden) return null

  return (
    <div
      ref={loaderRef}
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        zIndex: 1500,
      }}
    >
      {/* 50FPS — центр */}
      <div
        ref={titleRef}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "#fff",
          fontWeight: 700,
          fontSize: "clamp(42px, 7vw, 90px)",
          letterSpacing: "3px",
          whiteSpace: "nowrap",
        }}
      >
        {loadText}
      </div>

      {/* LOADING — справа от центра */}
      <div
        ref={loadingRef}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translateY(-50%)",
          marginLeft: "10px",
          display: "flex",
          gap: "4px",
          WebkitTextStroke: "1px #fff",
          color: "transparent",
          fontWeight: 700,
          fontSize: "clamp(42px, 7vw, 90px)",
          opacity: 0,
        }}
      >
        {["L", "O", "A", "D", "I", "N", "G"].map((letter, i) => (
          <span
            key={i}
            ref={(el) => {
              digitSpansRef.current[i] = el
            }}
            style={{ display: "inline-block" }}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  )
}

export default PageLoader
