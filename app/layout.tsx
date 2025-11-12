import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Sora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _sora = Sora({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kuis Alkitab - Uji Pengetahuan Anda",
  description:
    "Aplikasi kuis Alkitab interaktif dengan pertanyaan menarik. Uji pengetahuan Anda tentang Alkitab dengan cara yang menyenangkan.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body
        className={`font-sans antialiased bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-900 dark:to-slate-800`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
