"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 -right-40 w-80 h-80 bg-accent/20 dark:bg-accent/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-secondary/15 dark:bg-secondary/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="max-w-4xl w-full relative z-10 space-y-12">
        {/* Hero Section - Minimal but impactful */}
        <div className="text-center space-y-6 animate-slide-up">
          <div className="inline-block p-4 bg-primary/10 dark:bg-primary/20 rounded-2xl border border-primary/20 backdrop-blur-sm">
            <div className="text-6xl md:text-7xl">📖</div>
          </div>
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            SoulFuel
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 font-medium max-w-2xl mx-auto">
            Makanan Rohani
          </p>
        </div>

        {/* CTA Buttons - Bold and Interactive */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <Link
            href="/quiz"
            className="group relative px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:shadow-primary/50 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative flex items-center justify-center gap-2">
              Mulai Sekarang
              <span className="text-xl">→</span>
            </span>
          </Link>
          <Link
            href="/quiz?admin=true"
            className="group px-8 py-4 bg-white dark:bg-foreground/10 hover:bg-accent/20 text-primary dark:text-accent font-bold rounded-xl transition-all duration-300 border-2 border-primary/50 hover:border-accent transform hover:scale-105"
          >
            <span className="flex items-center justify-center gap-2">⚙️ Admin</span>
          </Link>
        </div>

        {/* Stats Grid - Visual instead of text heavy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          {[
            { icon: "✨", value: "The Bible", label: "Learning to get closer to God" },
          ].map((stat, i) => (
            <div
              key={i}
              className="group p-6 bg-white dark:bg-foreground/5 rounded-2xl border border-border hover:border-accent/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-1"
            >
              <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">{stat.icon}</div>
              <div className="text-3xl font-black text-primary dark:text-accent mb-1">{stat.value}</div>
              <div className="text-sm text-foreground/60 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
