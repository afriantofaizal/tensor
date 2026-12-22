import type { Metadata } from "next"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"
import { Toaster } from "@/src/components/ui/sonner"

import { MotionProvider } from "@/src/components/motion-provider"
import "@/src/styles/globals.css"

// Self-hosted variable fonts (latin subset from Google Fonts), so builds never fetch fonts.
// Geist carries the interface; Nunito, the logo's face, is kept for the large brand numerals.
const geist = localFont({
  src: "../assets/fonts/geist-latin-variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
})

const nunito = localFont({
  src: "../assets/fonts/nunito-latin-variable.woff2",
  weight: "200 1000",
  display: "swap",
  variable: "--font-nunito",
  // Only used below the fold, so don't compete with the first paint
  preload: false,
  fallback: ["ui-rounded", "system-ui", "sans-serif"],
})

export const metadata: Metadata = {
  title: "Tensor Security Asia Pacific",
  description: "Smart way to secure your building start with us",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${nunito.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only z-100 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground focus-visible:not-sr-only focus-visible:fixed focus-visible:px-5 focus-visible:py-3 focus-visible:top-4 focus-visible:left-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          Skip to content
        </a>
        <Toaster richColors position="top-center" />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

