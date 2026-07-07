"use client"

import { Fragment, useState } from "react"
import Preloader from "./preloader"

export default function PreloaderProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [loading, setLoading] = useState(true)

  return (
    <Fragment>
      {loading && (
        <Preloader
          loadText="50FPS"
          onLoaded={() => {
            setLoading(false)
          }}
        />
      )}
      <div
        className={
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-300"
        }
      >
        {children}
      </div>
    </Fragment>
  )
}
