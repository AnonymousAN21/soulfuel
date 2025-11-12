"use client"

import { useState, useEffect } from "react"
import QuizContainer from "@/components/quiz-container"
import AdminPanel from "@/components/admin-panel"
import type { Quiz } from "@/types/quiz"

export default function Home() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch quiz data from JSON
    fetch("/quiz-data.json")
      .then((res) => res.json())
      .then((data) => {
        setQuizzes(data.quizzes)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error loading quiz data:", error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <main className="min-h-screen py-6 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 dark:text-white">📖 Kuis Alkitab</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Uji pengetahuan Anda tentang Alkitab dengan pertanyaan menarik
            </p>
          </div>
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
          >
            {isAdmin ? "👁️ Mode Kuis" : "⚙️ Admin"}
          </button>
        </div>

        {/* Content */}
        {isAdmin ? <AdminPanel quizzes={quizzes} setQuizzes={setQuizzes} /> : <QuizContainer quizzes={quizzes} />}
      </div>
    </main>
  )
}
