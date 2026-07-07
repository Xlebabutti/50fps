import type { Metadata } from "next"
import { Onest } from "next/font/google"
import { cn } from "@/lib/utils"
import { AppProvider } from "./_providers"
import "./globals.css"

export const metadata: Metadata = {
  title: "50FPS",
  description: "",
}

const geistSans = Onest({
  variable: "--sant-serif",
  subsets: ["latin"],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn("antialiased", geistSans.className, "font-sans")}
    >
      <body className="flex min-h-screen flex-col bg-background">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  )
}
