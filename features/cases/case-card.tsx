'use client';

import { cn } from '@/shared/lib/css';
import Image from 'next/image';

interface CaseCardProps {
  title: string;
  subtitle?: string;
  image: string;
  className?: string;
}

export function CaseCard({ title, subtitle, image, className }: CaseCardProps) {
  return (
    <div
      className={cn(
        'group relative aspect-3/4 overflow-hidden rounded-2xl cursor-pointer bg-[#080808]',
        className
      )}
    >
      {/* Background image */}
      <Image
        src={image}
        alt={title}
        fill
        quality={100}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />

      {/* Красная акцентная линия сверху при ховере */}
      <div className="absolute top-0 left-0 right-0 h-0.75 bg-[#ff3b3b] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Vertical label at bottom-left */}
      <div className="absolute bottom-6 left-5 flex items-end gap-2 z-10">
        <div
          className="flex items-center gap-1.5"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
          }}
        >
          {/* Красные слэши */}
          <span className="text-[#ff3b3b] text-lg font-black leading-none tracking-tight group-hover:scale-110 transition-transform duration-500">
            {'//'}
          </span>

          {/* Title text */}
          <span className="text-white font-black text-lg md:text-xl leading-tight tracking-tight uppercase group-hover:translate-x-1 transition-transform duration-500">
            {title}
          </span>

          {/* Subtitle if exists */}
          {subtitle && (
            <span className="text-white/60 font-semibold text-xs md:text-sm leading-tight tracking-tight uppercase group-hover:text-white/80 transition-colors duration-500">
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Красный круг с иконкой появляется при ховере */}
      {/* <div className="absolute top-5 right-5 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ff3b3b]/10 border border-[#ff3b3b]/30 backdrop-blur-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ff3b3b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </div> */}
    </div>
  );
}
