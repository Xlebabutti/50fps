import type { ReactNode } from "react"

type IAppWrapperProps = {
  sidebar: ReactNode
  children: ReactNode
  overlay?: ReactNode
}

export function AppWrapper({ sidebar, children, overlay }: IAppWrapperProps) {
  return (
    <div className="flex h-full min-h-screen bg-background text-foreground">
      {sidebar}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-5xl px-8 py-8">{children}</div>
      </main>
      {overlay && <div className="fixed right-4 bottom-4 z-50">{overlay}</div>}
    </div>
  )
}
