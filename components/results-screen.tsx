"use client"

import Link from "next/link"

interface ResultsScreenProps {
  score: number
  total: number
  onRestart: () => void
}

export default function ResultsScreen({ score, total, onRestart }: ResultsScreenProps) {
  const percentage = Math.round((score / total) * 100)

  const getResult = () => {
    if (percentage === 100) return { emoji: "🏆", title: "Sempurna!" }
    if (percentage >= 80) return { emoji: "🎉", title: "Luar Biasa!" }
    if (percentage >= 60) return { emoji: "👍", title: "Bagus!" }
    return { emoji: "💪", title: "Coba Lagi!" }
  }

  const result = getResult()

  return (
    <div className="w-full max-w-2xl mx-auto flex items-center justify-center min-h-[70vh] p-6">
      <div className="bg-white dark:bg-foreground/5 rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center border border-border space-y-8 animate-slide-up">
        <div className="text-7xl md:text-8xl animate-bounce">{result.emoji}</div>

        <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          {result.title}
        </h2>

        <div className="flex flex-col items-center gap-4">
          <div className="relative w-48 h-48 md:w-56 md:h-56">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-gray-200 dark:text-foreground/10"
              />
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${(percentage / 100) * 565.48} 565.48`}
                className="text-primary dark:text-accent transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-5xl md:text-6xl font-black text-primary dark:text-accent">{percentage}%</div>
              <div className="text-sm text-foreground/60 font-semibold mt-2">
                {score}/{total}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            onClick={onRestart}
            className="flex-1 bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            Coba Lagi
          </button>
          <Link
            href="/"
            className="flex-1 bg-white dark:bg-foreground/10 hover:bg-accent/20 text-primary dark:text-accent font-bold py-3 px-4 rounded-xl transition-all duration-300 border-2 border-primary/50 hover:border-accent transform hover:scale-105"
          >
            Beranda
          </Link>
        </div>
      </div>
    </div>
  )
}
