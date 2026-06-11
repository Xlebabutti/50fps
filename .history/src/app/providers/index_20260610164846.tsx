'use client';


import { StrictMode } from 'react';


export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <StrictMode>
 
        <AppSessionProvider />
        <QueryClientProvider client={queryClient} />
        <ApolloClientProvider>
          <ToastProvider />
          <EventsProvider>{children}</EventsProvider>
        </ApolloClientProvider>
    
    </StrictMode>
  );
}
