"use client"

import { useState } from "react"
import QuizCard from "./quiz-card"
import ResultsScreen from "./results-screen"
import type { Quiz } from "@/types/quiz"

interface QuizContainerProps {
  quizzes: Quiz[]
}

export default function QuizContainer({ quizzes }: QuizContainerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [quizComplete, setQuizComplete] = useState(false)

  if (quizzes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-300 text-lg">Tidak ada pertanyaan kuis yang tersedia</p>
      </div>
    )
  }

  const handleAnswer = (index: number) => {
    if (answered) return

    setSelectedAnswer(index)
    setAnswered(true)

    if (index === quizzes[currentIndex].jawabanBenar) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setAnswered(false)
      setSelectedAnswer(null)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
    setQuizComplete(false)
  }

  if (quizComplete) {
    return <ResultsScreen score={score} total={quizzes.length} onRestart={handleRestart} />
  }

  const currentQuiz = quizzes[currentIndex]

  return (
    <div className="w-full">
      <QuizCard
        quiz={currentQuiz}
        questionNumber={currentIndex + 1}
        totalQuestions={quizzes.length}
        answered={answered}
        selectedAnswer={selectedAnswer}
        onAnswer={handleAnswer}
        onNext={handleNext}
        score={score}
      />
    </div>
  )
}
