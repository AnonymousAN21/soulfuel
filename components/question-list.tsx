"use client"

import type { Quiz } from "@/types/quiz"

interface QuestionListProps {
  quizzes: Quiz[]
  onEdit: (quiz: Quiz) => void
  onDelete: (id: number) => void
}

export default function QuestionList({ quizzes, onEdit, onDelete }: QuestionListProps) {
  if (quizzes.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl">
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Belum ada pertanyaan. Silakan tambah pertanyaan baru.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-blue-900 dark:text-white">📋 Daftar Pertanyaan ({quizzes.length})</h3>
      <div className="space-y-3">
        {quizzes.map((quiz, index) => (
          <div
            key={quiz.id}
            className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Pertanyaan {index + 1}</p>
                <p className="text-gray-900 dark:text-white font-semibold mb-2">{quiz.pertanyaan}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Jawaban benar:</strong> {quiz.jawaban[quiz.jawabanBenar]}
                </p>
              </div>
              <div className="flex gap-2 ml-4">
                <button
                  onClick={() => onEdit(quiz)}
                  className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm font-semibold transition-colors"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => onDelete(quiz.id)}
                  className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-semibold transition-colors"
                >
                  🗑️ Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
