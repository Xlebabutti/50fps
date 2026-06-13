import type { ReactNode } from "react"

type IAppWrapperProps = {
  sidebar: ReactNode
  children: ReactNode
  overlay?: ReactNode
}

export function AppWrapper({ sidebar, children, overlay }: IAppWrapperProps) {
  return (
    <div className="flex h-full min-h-screen w-full bg-background text-foreground">
      {sidebar}
      {overlay}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full px-6 py-6">{children}</div>
      </main>
    </div>
  )
}
