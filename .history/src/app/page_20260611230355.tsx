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
      <svg
        fill="currentColor"
        viewBox="0 0 147 70"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="size-10 text-white"
      >
        <path d="M56 50.2031V14H70V60.1562C70 65.5928 65.5928 70 60.1562 70C57.5605 70 54.9982 68.9992 53.1562 67.1573L0 14H19.7969L56 50.2031Z" />
        <path d="M147 56H133V23.9531L100.953 56H133V70H96.6875C85.8144 70 77 61.1856 77 50.3125V14H91V46.1562L123.156 14H91V0H127.312C138.186 0 147 8.81439 147 19.6875V56Z" />
      </svg>
    </div>
  )
}
