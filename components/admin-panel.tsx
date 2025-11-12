"use client"

import { useState } from "react"
import Link from "next/link"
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
      <Link
        href="/quiz"
        className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-4"
      >
        <span>←</span> Kembali ke Mode Kuis
      </Link>

      {/* Add New Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full bg-gradient-to-r from-accent to-primary hover:shadow-2xl hover:shadow-accent/30 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105"
        >
          ➕ Tambah Pertanyaan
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
