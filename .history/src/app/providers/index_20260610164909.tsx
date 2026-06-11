'use client';


import { StrictMode } from 'react';


export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <StrictMode>
 

             {children}
       
    
    </StrictMode>
  );
}
