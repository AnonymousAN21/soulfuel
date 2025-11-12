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

  const answers = "pilihan" in quiz ? quiz.pilihan : quiz.jawaban || []
  const correctAnswer = "jawabanBenar" in quiz ? quiz.jawabanBenar : undefined

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="bg-white dark:bg-foreground/5 rounded-2xl p-6 shadow-lg border border-border">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-bold text-primary dark:text-accent">
            Soal {questionNumber}/{totalQuestions}
          </span>
          <span className="text-sm font-bold text-accent dark:text-orange-400">Skor: {score}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-foreground/10 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-primary via-secondary to-accent h-3 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white dark:bg-foreground/5 rounded-2xl p-8 shadow-lg border border-border">
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-8 leading-tight">{quiz.pertanyaan}</h2>

        <div className="space-y-3 mb-8">
          {answers.map((jawaban, index) => {
            const isCorrect = index === correctAnswer
            const isSelected = selectedAnswer === index

            return (
              <button
                key={index}
                onClick={() => !answered && onAnswer(index)}
                disabled={answered}
                className={`w-full p-4 rounded-xl text-left font-semibold transition-all duration-200 border-2 transform ${
                  isSelected
                    ? isCorrect
                      ? "bg-green-100 dark:bg-green-950 border-green-500 text-green-900 dark:text-green-100 scale-105"
                      : "bg-red-100 dark:bg-red-950 border-red-500 text-red-900 dark:text-red-100 scale-105"
                    : answered && !isCorrect
                      ? "bg-gray-50 dark:bg-foreground/5 border-border text-foreground/50 opacity-50"
                      : "bg-white dark:bg-foreground/5 border-border hover:border-primary/50 hover:bg-primary/5 cursor-pointer hover:shadow-md"
                } ${answered ? "cursor-not-allowed" : ""}`}
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent text-white font-bold text-sm flex-shrink-0">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{jawaban}</span>
                </span>
              </button>
            )
          })}
        </div>

        {answered && (
          <div className="p-4 bg-primary/10 dark:bg-primary/20 border-l-4 border-primary rounded-lg mb-6 animate-slide-up">
            <p className="font-semibold text-foreground mb-2">
              {selectedAnswer === correctAnswer ? "✅ Benar!" : "❌ Salah"}
            </p>
            {quiz.penjelasan && (
              <>
                <p className="text-sm text-foreground/80 mb-2">{quiz.penjelasan}</p>
                {quiz.referensi && <p className="text-xs text-primary dark:text-accent font-mono">{quiz.referensi}</p>}
              </>
            )}
          </div>
        )}

        {answered && (
          <button
            onClick={onNext}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 animate-slide-up"
          >
            {questionNumber === totalQuestions ? "✓ Selesai" : "Lanjut →"}
          </button>
        )}
      </div>
    </div>
  )
}
