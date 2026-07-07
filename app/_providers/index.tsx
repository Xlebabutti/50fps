'use client';

import { ComposeChildren } from '@/shared/lib/react';
import PreloaderProvider from '../(site)/preloader-provider';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ComposeChildren>
      <PreloaderProvider>{children}</PreloaderProvider>
    </ComposeChildren>
  );
}
