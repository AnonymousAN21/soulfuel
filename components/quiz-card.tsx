"use client"

import type { Quiz } from "@/types/quiz"

interface QuizCardProps {
  quiz: Quiz
  questionNumber: number
  totalQuestions: number
  answered: boolean
  selectedAnswer: number | null
  onAnswer: (index: number) => void
  onNext: () => void
  score: number
}

export default function QuizCard({
  quiz,
  questionNumber,
  totalQuestions,
  answered,
  selectedAnswer,
  onAnswer,
  onNext,
  score,
}: QuizCardProps) {
  const progressPercentage = (questionNumber / totalQuestions) * 100

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            Pertanyaan {questionNumber} dari {totalQuestions}
          </span>
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Skor: {score}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-600 to-blue-400 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 dark:text-white mb-8">{quiz.pertanyaan}</h2>

        {/* Answer Options */}
        <div className="space-y-3 mb-8">
          {quiz.jawaban.map((jawaban, index) => (
            <button
              key={index}
              onClick={() => onAnswer(index)}
              disabled={answered}
              className={`w-full p-4 rounded-lg text-left font-semibold transition-all duration-200 ${
                selectedAnswer === index
                  ? index === quiz.jawabanBenar
                    ? "bg-green-500 text-white shadow-lg scale-105"
                    : "bg-red-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-white hover:bg-blue-100 dark:hover:bg-slate-600"
              } ${answered ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              <span className="flex items-center">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 mr-3">
                  {String.fromCharCode(65 + index)}
                </span>
                {jawaban}
              </span>
            </button>
          ))}
        </div>

        {/* Explanation */}
        {answered && (
          <div className="bg-blue-50 dark:bg-slate-700 border-l-4 border-blue-600 p-4 mb-6 rounded">
            <p className="text-gray-700 dark:text-gray-200">
              <strong className="text-blue-600 dark:text-blue-400">Penjelasan:</strong> {quiz.penjelasan}
            </p>
          </div>
        )}

        {/* Next Button */}
        {answered && (
          <button
            onClick={onNext}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200"
          >
            Lanjutkan →
          </button>
        )}
      </div>
    </div>
  )
}
