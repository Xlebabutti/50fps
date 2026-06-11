'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';

import { ApolloClientProvider } from './apollo-client-provider';
import { ToastProvider } from './toast-provider';
import { EventsProvider } from '@/entities/event/ui/events-provider';
import { AppSessionProvider } from '@/entities/user/session';
import { queryClient } from '@/shared/api/query-client';
import { ComposeChildren } from '@/shared/lib/react/compose-children';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <StrictMode>
      <ComposeChildren>
        <AppSessionProvider />
        <QueryClientProvider client={queryClient} />
        <ApolloClientProvider>
          <ToastProvider />
          <EventsProvider>{children}</EventsProvider>
        </ApolloClientProvider>
      </ComposeChildren>
    </StrictMode>
  );
}
