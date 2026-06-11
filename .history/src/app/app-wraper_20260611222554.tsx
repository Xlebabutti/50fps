import type { ReactNode } from "react"

type IAppWrapperProps = {
  sidebar: ReactNode
  children: ReactNode
  overlay?: ReactNode
}

export function AppWrapper({ sidebar, children, overlay }: IAppWrapperProps) {
  return (
    <div className="flex h-full min-h-screen bg-background text-foreground">
      {/* <aside className="w-64 shrink-0 border-r border-sidebar-border bg-sidebar"> */}
      {sidebar}
      {/* </aside> */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-5xl px-8 py-8">{children}</div>
      </main>
      {overlay}
    </div>
  )
}
