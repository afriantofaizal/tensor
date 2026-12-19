import type { Metadata } from "next"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"
import { Toaster } from "@/src/components/ui/sonner"

import { MotionProvider } from "@/src/components/motion-provider"
import "@/src/styles/globals.css"

// Self-hosted variable fonts (latin subset from Google Fonts). Loading them locally avoids
// next/font/google fetching at build time, which intermittently fails under Turbopack.
const nunito = localFont({
  src: "../assets/fonts/nunito-latin-variable.woff2",
  weight: "200 1000",
  variable: "--font-nunito",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
})

const geistMono = localFont({
  src: "../assets/fonts/geist-mono-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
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
      className={`${nunito.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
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

