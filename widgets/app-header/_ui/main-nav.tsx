'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SwapText } from './swap-text';

gsap.registerPlugin(ScrollToPlugin);

export function MainNav() {
  const scrollToSection = (id: string) => {
    gsap.to(window, { duration: 1, scrollTo: id });
  };

  return (
    <nav className="text- flex flex-col gap-12 text-xl font-light md:flex-row md:items-center">
      <Link href="#services" onClick={() => scrollToSection('#services')}>
        <SwapText>Услуги</SwapText>
      </Link>
      <Link
        className="text-white hover:underline hover:decoration-white/75 hover:decoration-2 hover:underline-offset-8"
        href="#about"
        onClick={() => scrollToSection('#approach')}
      >
        <SwapText>Подход</SwapText>
      </Link>
      <Link
        className="text-white hover:underline hover:decoration-white/75 hover:decoration-2 hover:underline-offset-8"
        href="#pricing"
        onClick={() => scrollToSection('#cases')}
      >
        <SwapText>Кейсы</SwapText>
      </Link>
      {/* <Link
        className="text-white hover:underline hover:decoration-white/75 hover:decoration-2 hover:underline-offset-8"
        href="/platform"
      >
        <SwapText>Платформа</SwapText>
      </Link> */}
      <Link
        className="text-white hover:underline hover:decoration-white/75 hover:decoration-2 hover:underline-offset-8"
        href="#contact"
        onClick={() => scrollToSection('#contact')}
      >
        <SwapText>Контакты</SwapText>
      </Link>
    </nav>
  );
}
