'use client';

import { ArrowRight, LucideIcon } from 'lucide-react';

interface ApproachCardProps {
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
}

export default function ApproachCard({
  number,
  title,
  description,
  tags,
  icon: Icon,
}: ApproachCardProps) {
  return (
    <div className="group relative w-full min-h-100 md:min-h-125 bg-[#080808] border-y border-white/10 overflow-hidden cursor-pointer flex flex-col md:flex-row items-center justify-between px-6 lg:px-16 py-12 transition-colors hover:bg-[#0c0c0c]">
      {/* Большой номер на фоне */}
      <div className="absolute top-0 right-0 text-[20vw] font-black font-display text-white/3 leading-none select-none pointer-events-none group-hover:text-[#ff3b3b]/5 transition-colors duration-500">
        {number}
      </div>

      {/* Анимационная полоса при ховере */}
      <div className="absolute inset-0 bg-[#ff3b3b]/5 -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out z-0 pointer-events-none"></div>

      {/* Левый контент */}
      <div className="relative z-10 max-w-2xl flex flex-col items-start gap-6">
        <h3 className="text-4xl md:text-7xl font-black font-display text-white uppercase italic tracking-tighter group-hover:translate-x-4 transition-transform duration-500">
          {title}
        </h3>

        <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-lg group-hover:text-gray-300 transition-colors">
          {description}
        </p>

        {/* Теги */}
        <div className="flex flex-wrap gap-4 mt-4">
          {tags.map((tag) => (
            <div
              key={tag}
              className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-wider"
            >
              <span className="w-1.5 h-1.5 bg-[#ff3b3b] rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></span>
              {tag}
            </div>
          ))}
        </div>
      </div>

      {/* Правый контент */}
      <div className="relative z-10 flex flex-col items-end gap-8 mt-10 md:mt-0">
        {/* Круг с номером */}
        <div className="p-8 border border-white/5 rounded-full bg-white/2 group-hover:scale-110 group-hover:border-[#ff3b3b]/30 group-hover:bg-[#ff3b3b]/10 transition-all duration-500">
          <Icon
            className="w-12 h-12 md:w-16 md:h-16 text-white/20 group-hover:text-[#ff3b3b] transition-colors"
            strokeWidth={1.5}
          />
        </div>

        {/* Ссылка */}
        {/* <div className="flex items-center gap-4 text-white font-mono text-sm uppercase tracking-widest group-hover:text-[#ff3b3b] transition-colors">
          Подробнее
          <div className="p-3 bg-white text-black rounded-full group-hover:bg-[#ff3b3b] transition-colors">
            <ArrowRight
              className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500"
              strokeWidth={2}
            />
          </div>
        </div> */}
      </div>
    </div>
  );
}
