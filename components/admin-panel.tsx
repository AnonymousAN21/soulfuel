"use client"

import { useState } from "react"
import QuestionForm from "./question-form"
import QuestionList from "./question-list"
import type { Quiz } from "@/types/quiz"

interface AdminPanelProps {
  quizzes: Quiz[]
  setQuizzes: (quizzes: Quiz[]) => void
}

export default function AdminPanel({ quizzes, setQuizzes }: AdminPanelProps) {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)

  const handleSave = (updatedQuizzes: Quiz[]) => {
    setQuizzes(updatedQuizzes)
    setShowForm(false)
    setEditingId(null)
    // Save to JSON file via API
    fetch("/api/update-quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizzes: updatedQuizzes }),
    }).catch((err) => console.error("Error saving quiz:", err))
  }

  const handleDelete = (id: number) => {
    const updatedQuizzes = quizzes.filter((q) => q.id !== id)
    handleSave(updatedQuizzes)
  }

  const handleEdit = (quiz: Quiz) => {
    setEditingId(quiz.id)
    setShowForm(true)
  }

  return (
    <div className="space-y-6">
      {/* Add New Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200"
        >
          ➕ Tambah Pertanyaan Baru
        </button>
      )}

      {/* Form */}
      {showForm && (
        <QuestionForm
          quizzes={quizzes}
          editingId={editingId}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false)
            setEditingId(null)
          }}
        />
      )}

      {/* Questions List */}
      <QuestionList quizzes={quizzes} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}
