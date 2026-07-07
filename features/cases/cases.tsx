'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/shared/ui/base/carousel';
import { CaseCard } from './case-card';

const cases = [
  {
    title: 'TOP DOG',
    subtitle: 'кулачные бои',
    image: '/images/cases/top-dog.jpg',
  },
  {
    title: 'GEELY',
    subtitle: 'презентации автомобилей',
    image: '/images/cases/geely.jpg',
  },
  {
    title: 'FSA Contender',
    subtitle: 'корпоративный спорт',
    image: '/images/cases/fsa.jpg',
  },
  {
    title: 'Альфа-Банк',
    subtitle: 'презентации продуктов',
    image: '/images/cases/alpha.jpg',
  },
  {
    title: 'Совет Федерации',
    subtitle: 'государственные контракты',
    image: '/images/cases/council.jpg',
  },
  {
    title: 'X5 GROUP',
    subtitle: 'корпоративные тренинги',
    image: '/images/cases/5.jpg',
  },
  {
    title: 'Fight Nights',
    subtitle: 'ММА-турниры',
    image: '/images/cases/FN.jpg',
  },
  {
    title: 'Сечка.Медиа',
    subtitle: 'съёмка шоу',
    image: '/images/cases/example.jpg',
  },
];

export default function CasesPage() {
  return (
    <section id="cases" className="h-full bg-background py-8 md:py-24">
      <div className="flex flex-col items-center text-center mb-20">
        <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#7a7a82]">
          всё только начинается
        </span>
        <h2 className="mt-4 text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tight text-[#f0f0f0]">
          кейсы
        </h2>
      </div>

      {/* Desktop: 4 cards visible */}
      <div className="hidden lg:grid lg:grid-cols-4 gap-6">
        {cases.slice(0, 46).map((item) => (
          <CaseCard
            key={item.title}
            title={item.title}
            subtitle={item.subtitle}
            image={item.image}
          />
        ))}
      </div>

      {/* Tablet: carousel with 3 visible - ИСПРАВЛЕНО */}
      <div className="hidden sm:block lg:hidden">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
        >
          <CarouselContent className="-ml-3">
            {cases.map(
              (
                item // Убрал slice(0, 6)
              ) => (
                <CarouselItem key={item.title} className="pl-3 basis-1/3">
                  <CaseCard
                    title={item.title}
                    subtitle={item.subtitle}
                    image={item.image}
                  />
                </CarouselItem>
              )
            )}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-[#ff3b3b]/10 border-0 text-[#ff3b3b] hover:bg-[#ff3b3b]/20 backdrop-blur-sm" />
          <CarouselNext className="right-2 bg-[#ff3b3b]/10 border-0 text-[#ff3b3b] hover:bg-[#ff3b3b]/20 backdrop-blur-sm" />
        </Carousel>
      </div>

      {/* Mobile: carousel with 70% width */}
      <div className="block sm:hidden">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
        >
          <CarouselContent className="-ml-3">
            {cases.map((item) => (
              <CarouselItem key={item.title} className="pl-3 basis-[70%]">
                <CaseCard
                  title={item.title}
                  subtitle={item.subtitle}
                  image={item.image}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-[#ff3b3b]/10 border-0 text-[#ff3b3b] hover:bg-[#ff3b3b]/20 backdrop-blur-sm" />
          <CarouselNext className="right-2 bg-[#ff3b3b]/10 border-0 text-[#ff3b3b] hover:bg-[#ff3b3b]/20 backdrop-blur-sm" />
        </Carousel>
      </div>
    </section>
  );
}
