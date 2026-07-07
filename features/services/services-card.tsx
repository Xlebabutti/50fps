'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  details: string[];
  icon: LucideIcon;
}

export default function ServiceCard({
  number,
  title,
  description,
  details,
  icon: Icon,
}: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-[#080808] border border-white/10 p-8 transition-all duration-500 hover:bg-[#0c0c0c]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top accent line - появляется при ховере */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] transition-colors duration-500"
        style={{
          backgroundColor: isHovered ? '#ff3b3b' : 'transparent',
        }}
      />

      {/* Большой номер на фоне */}
      <div className="absolute top-4 right-4 text-[8rem] font-black font-display text-white/3 leading-none select-none pointer-events-none group-hover:text-[#ff3b3b]/5 transition-colors duration-500">
        {number}
      </div>

      {/* Number + Icon header */}
      <div className="flex items-start justify-between mb-8 relative z-10">
        <span
          className="text-6xl md:text-7xl font-black italic leading-none transition-colors duration-500"
          style={{
            color: isHovered ? '#ff3b3b' : '#2a2a2e',
          }}
        >
          {number}
        </span>
        <div
          className="flex h-16 w-16 items-center justify-center rounded-full transition-all duration-500"
          style={{
            backgroundColor: isHovered
              ? 'rgba(255, 59, 59, 0.1)'
              : 'rgba(42, 42, 46, 0.6)',
            border: `1.5px solid ${
              isHovered ? 'rgba(255, 59, 59, 0.3)' : 'rgba(58, 58, 62, 0.5)'
            }`,
          }}
        >
          <Icon
            className="h-7 w-7 transition-colors duration-500"
            style={{
              color: isHovered ? '#ff3b3b' : '#5a5a62',
            }}
            strokeWidth={1.5}
          />
        </div>
      </div>

      {/* Title */}
      <h3
        className="text-2xl md:text-3xl font-black italic uppercase leading-tight tracking-tight mb-4 transition-colors duration-500 relative z-10"
        style={{
          color: isHovered ? '#f0f0f0' : '#e0e0e4',
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p className="text-base leading-relaxed text-[#7a7a82] mb-6 relative z-10">
        {description}
      </p>

      {/* Divider */}
      <div
        className="h-px w-full mb-6 transition-colors duration-500 relative z-10"
        style={{
          backgroundColor: isHovered
            ? 'rgba(255, 59, 59, 0.2)'
            : 'rgba(58, 58, 62, 0.4)',
        }}
      />

      {/* Detail tags */}
      <div className="flex flex-col gap-3 relative z-10">
        {details.map((detail) => (
          <div key={detail} className="flex items-center gap-3">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500"
              style={{
                backgroundColor: isHovered ? '#ff3b3b' : '#3a3a3e',
              }}
            />
            <span className="text-xs font-medium tracking-[0.15em] uppercase text-[#7a7a82]">
              {detail}
            </span>
          </div>
        ))}
      </div>

      {/* Подробнее ссылка */}
      {/* <div className="mt-8 flex items-center justify-end relative z-10">
        <div className="flex items-center gap-3 text-white font-mono text-xs uppercase tracking-widest group-hover:text-[#ff3b3b] transition-colors">
          <span
            className="transition-colors duration-500"
            style={{
              color: isHovered ? '#ff3b3b' : '#5a5a62',
            }}
          >
            Подробнее
          </span>
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-500"
            style={{
              backgroundColor: isHovered ? '#ff3b3b' : '#2a2a2e',
              color: isHovered ? '#080808' : '#5a5a62',
            }}
          >
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
      </div> */}
    </div>
  );
}
