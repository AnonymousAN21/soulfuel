"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import QuizContainer from "@/components/quiz-container"
import AdminPanel from "@/components/admin-panel"
import AdminLogin from "@/components/admin-login"
import type { Quiz } from "@/types/quiz"

function QuizPageContent() {
  const searchParams = useSearchParams()
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [isAdmin, setIsAdmin] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const adminParam = searchParams.get("admin")
    if (adminParam === "true") {
      setIsAdmin(true)
    }
  }, [searchParams])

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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (isAdmin && !isAuthenticated) {
    return <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} />
  }

  return (
    <main className="min-h-screen py-6 px-4 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8 py-4 border-b border-primary/20">
          <Link href="/" className="group flex items-center gap-2 hover:gap-3 transition-all">
            <span className="text-2xl">←</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-primary dark:text-accent">Kuis Alkitab</h1>
            </div>
          </Link>

          <button
            onClick={() => {
              if (isAdmin) {
                setIsAuthenticated(false)
                setIsAdmin(false)
              } else {
                setIsAdmin(true)
              }
            }}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 text-white font-bold transition-all duration-300 transform hover:scale-105"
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

export default function QuizPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <QuizPageContent />
    </Suspense>
  )
}
