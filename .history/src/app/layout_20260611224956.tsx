import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google"

import "./globals.css"

import { cn } from "@/shared/lib/utils"
import { AppProvider } from "./providers"
import { AppHeader } from "@/widgets/app-sidebar/app-header/app-header"

const ibmPlexSansHeading = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
})

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        "font-mono",
        geistMono.variable,
        ibmPlexSansHeading.variable
      )}
    >
      <body>
        <AppProvider>
          {" "}
          <AppHeader variant="public" />
          {children}
        </AppProvider>
      </body>
    </html>
  )
}
