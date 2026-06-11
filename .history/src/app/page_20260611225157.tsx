export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      {/* Заголовок */}
      <div>
        <h1 className="text-2xl font-semibold">Дашборд</h1>
        <p className="text-muted-foreground">
          Обзор системы и текущей активности
        </p>
      </div>

      {/* Карточки статистики */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Активные трансляции</p>
          <p className="text-2xl font-bold">3</p>
        </div>

        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Всего проектов</p>
          <p className="text-2xl font-bold">12</p>
        </div>

        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Зрители сейчас</p>
          <p className="text-2xl font-bold">1 284</p>
        </div>
      </div>

      {/* Быстрые действия */}
      <div className="rounded-xl border p-4">
        <h2 className="mb-3 font-medium">Быстрые действия</h2>

        <div className="flex flex-wrap gap-2">
          <a
            href="/create-stream"
            className="rounded-lg border px-4 py-2 hover:bg-muted"
          >
            ➕ Создать трансляцию
          </a>

          <a
            href="/streams"
            className="rounded-lg border px-4 py-2 hover:bg-muted"
          >
            📡 Перейти к трансляциям
          </a>

          <a
            href="/projects"
            className="rounded-lg border px-4 py-2 hover:bg-muted"
          >
            📁 Открыть проекты
          </a>
        </div>
      </div>

      {/* Последние трансляции */}
      <div className="rounded-xl border p-4">
        <h2 className="mb-3 font-medium">Последние трансляции</h2>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm">
            <span>Стрим #102 — Valorant</span>
            <span className="text-muted-foreground">2 часа назад</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Стрим #101 — CS2</span>
            <span className="text-muted-foreground">Вчера</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Стрим #100 — Dota 2</span>
            <span className="text-muted-foreground">2 дня назад</span>
          </div>
        </div>
      </div>
    </div>
  )
}
