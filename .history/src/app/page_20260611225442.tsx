export default function Page() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of your streaming system
          </p>
        </div>

        <a
          href="/create-stream"
          className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          New Stream
        </a>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { label: "Active Streams", value: "3" },
          { label: "Projects", value: "12" },
          { label: "Live Viewers", value: "1,284" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border bg-card p-5 transition-colors hover:bg-muted/40"
          >
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Activity */}
        <div className="rounded-xl border bg-card lg:col-span-2">
          <div className="border-b p-5">
            <h2 className="text-sm font-medium">Recent activity</h2>
          </div>

          <div className="divide-y">
            {[
              "Stream #102 started",
              "Project 'Alpha' updated",
              "Stream #101 ended",
            ].map((item, i) => (
              <div
                key={i}
                className="cursor-pointer p-4 text-sm transition-colors hover:bg-muted/40"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Quick panel */}
        <div className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 text-sm font-medium">Quick actions</h2>

          <div className="flex flex-col gap-2">
            <a
              href="/streams"
              className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
            >
              View streams
            </a>

            <a
              href="/projects"
              className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
            >
              Open projects
            </a>

            <a
              href="/settings"
              className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
            >
              Settings
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
