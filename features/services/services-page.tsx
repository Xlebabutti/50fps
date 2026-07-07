"use client"

import { Sparkles, Video, Radio, Wrench } from "lucide-react"
import ServiceCard from "./services-card"

const services = [
  {
    number: "01",
    title: "Креатив",
    description:
      "Разрабатываем креативные решения под задачи бизнеса — от идеи до готовой концепции. Работаем не только с формой, но и со смыслом: каждая история решает конкретную задачу — вовлечь, объяснить или продать.",
    details: ["Концепция", "Сценарий", "Раскадровка"],
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Видеосъёмка",
    description:
      "Организуем полный цикл видеопроизводства — от подготовки площадки до финального материала. Контролируем каждый этап: съёмку, монтаж, графику и звук, чтобы на выходе вы получили цельный и качественный продукт.",
    details: ["Съёмка", "Монтаж", "Интеграция AI", "Графика", "Саунд-дизайн"],
    icon: Video,
  },
  {
    number: "03",
    title: "Прямые трансляции",
    description:
      "Проводим прямые эфиры любой сложности — от однокамерных решений до многокамерных трансляций со сложной логикой. Обеспечиваем полный контроль процесса, чёткую режиссуру и стабильность доставки сигнала.",
    details: [
      "Техническая проработка",
      "Автоматизация процессов",
      "Резервирование ключевых узлов",
      "Дистрибуция сигналов",
    ],
    icon: Radio,
  },
  {
    number: "04",
    title: "Техническое обеспечение",
    description:
      "Подбираем и настраиваем оборудование под задачи проекта. Обеспечиваем стабильную работу всех систем — от камер до передачи сигнала — даже в сложных условиях.",
    details: [
      "Современное оборудование",
      "Высокие стандарты качества",
      "Надёжность",
    ],
    icon: Wrench,
  },
]

export function ServicesPage() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="mb-20 flex flex-col items-center text-center">
        <span className="text-sm font-medium tracking-[0.3em] text-[#7a7a82] uppercase">
          Что мы делаем
        </span>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-[#f0f0f0] uppercase md:text-4xl lg:text-8xl">
          Услуги
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard
            key={service.number}
            number={service.number}
            title={service.title}
            description={service.description}
            details={service.details}
            icon={service.icon}
          />
        ))}
      </div>
    </section>
  )
}
