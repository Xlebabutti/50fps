export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      {/* Заголовок */}
      <div>
        <h1 className="text-2xl font-semibold">Дашборд</h1>
        <p className="text-sm text-muted-foreground">
          Обзор системы и текущей активности
        </p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Активные стримы</p>
          <p className="text-2xl font-semibold">3</p>
        </div>

        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Всего проектов</p>
          <p className="text-2xl font-semibold">12</p>
        </div>

        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Онлайн зрителей</p>
          <p className="text-2xl font-semibold">1 284</p>
        </div>
      </div>

      {/* Быстрые действия */}
      <div className="rounded-xl border p-4">
        <h2 className="mb-4 text-lg font-medium">Быстрые действия</h2>

        <div className="flex flex-wrap gap-2">
          <a
            href="/create-stream"
            className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
          >
            Создать трансляцию
          </a>

          <a href="/projects" className="rounded-lg border px-4 py-2 text-sm">
            Перейти к проектам
          </a>
        </div>
      </div>

      {/* Последние стримы */}
      <div className="rounded-xl border p-4">
        <h2 className="mb-4 text-lg font-medium">Последние трансляции</h2>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="font-medium">Стрим #102</p>
              <p className="text-xs text-muted-foreground">
                Запущен 2 часа назад
              </p>
            </div>
            <span className="text-sm text-green-500">LIVE</span>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="font-medium">Стрим #101</p>
              <p className="text-xs text-muted-foreground">Завершён вчера</p>
            </div>
            <span className="text-sm text-muted-foreground">OFFLINE</span>
          </div>
        </div>
      </div>
    </div>
  )
}
