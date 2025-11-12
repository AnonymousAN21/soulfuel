import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Sora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _sora = Sora({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tugas Agama",
  description: "Agama Tugas",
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
