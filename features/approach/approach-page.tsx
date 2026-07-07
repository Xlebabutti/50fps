'use client';

import { BookOpen, Layers, Lightbulb, Rocket, Shield } from 'lucide-react';
import ApproachCard from './approach-card';

const approaches = [
  {
    number: '01',
    title: 'Погружение',
    description:
      'Анализируем цели проекта, изучаем аудиторию и определяем ключевые месседжи для эфира.',
    tags: ['ИССЛЕДОВАНИЕ', 'ИНТЕРВЬЮ', 'БРИФ', 'ЦЕЛИ'],
    icon: BookOpen,
  },
  {
    number: '02',
    title: 'Концепция',
    description:
      'Выстраиваем логику подачи, визуальный язык и механику взаимодействия со зрителем.',
    tags: ['СТРУКТУРА', 'СЦЕНАРИЙ', 'ИНТЕРАКТИВ'],
    icon: Shield,
  },
  {
    number: '03',
    title: 'Техническое решение',
    description:
      'Подбираем оборудование, создаем технологическую схему, проводим тесты.',
    tags: ['ОБОРУДОВАНИЕ', 'НАСТРОЙКА', 'ТЕСТЫ'],
    icon: Layers,
  },
  {
    number: '04',
    title: 'Съёмка/трансляция',
    description:
      'Контролируем изображение, звук и динамику происходящего, принимая решения в реальном времени.',
    tags: ['РЕЖИССУРА', 'ЗВУК', 'СВЕТ', 'МОДЕРАЦИЯ'],
    icon: Lightbulb,
  },
  {
    number: '05',
    title: 'Постпродакшн',
    description:
      'Выделяем ключевые моменты, усиливаем визуальную подачу и адаптируем материалы под разные форматы и платформы.',
    tags: ['МОНТАЖ', 'ГРАФИКА', 'ДИСТРИБУЦИЯ', 'АРХИВ'],
    icon: Rocket,
  },
];

export default function ApproachPage() {
  return (
    <section id="approach" className="py-16 md:py-24">
      <div className="flex flex-col items-center text-center mb-20">
        <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#7a7a82]">
          Двигайся с нами
        </span>
        <h2 className="mt-3 text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tight text-[#f0f0f0]">
          Подход
        </h2>
      </div>

      <div className="flex flex-col">
        {approaches.map((approach) => (
          <ApproachCard
            key={approach.number}
            number={approach.number}
            title={approach.title}
            description={approach.description}
            tags={approach.tags}
            icon={approach.icon}
          />
        ))}
      </div>
    </section>
  );
}
