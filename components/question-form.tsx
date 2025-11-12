"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { Quiz } from "@/types/quiz"

interface QuestionFormProps {
  quizzes: Quiz[]
  editingId: number | null
  onSave: (quizzes: Quiz[]) => void
  onCancel: () => void
}

export default function QuestionForm({ quizzes, editingId, onSave, onCancel }: QuestionFormProps) {
  const [formData, setFormData] = useState<Omit<Quiz, "id">>({
    pertanyaan: "",
    jawaban: ["", "", "", ""],
    jawabanBenar: 0,
    penjelasan: "",
  })

  useEffect(() => {
    if (editingId) {
      const editingQuiz = quizzes.find((q) => q.id === editingId)
      if (editingQuiz) {
        setFormData({
          pertanyaan: editingQuiz.pertanyaan,
          jawaban: editingQuiz.jawaban,
          jawabanBenar: editingQuiz.jawabanBenar,
          penjelasan: editingQuiz.penjelasan,
        })
      }
    }
  }, [editingId, quizzes])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...formData.jawaban]
    newAnswers[index] = value
    setFormData((prev) => ({
      ...prev,
      jawaban: newAnswers,
    }))
  }

  const handleCorrectAnswerChange = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      jawabanBenar: index,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.pertanyaan.trim()) {
      alert("Pertanyaan tidak boleh kosong")
      return
    }

    if (formData.jawaban.some((j) => !j.trim())) {
      alert("Semua jawaban harus diisi")
      return
    }

    let updatedQuizzes: Quiz[]
    if (editingId) {
      updatedQuizzes = quizzes.map((q) => (q.id === editingId ? { ...q, ...formData } : q))
    } else {
      const newQuiz: Quiz = {
        id: Math.max(...quizzes.map((q) => q.id), 0) + 1,
        ...formData,
      }
      updatedQuizzes = [...quizzes, newQuiz]
    }

    onSave(updatedQuizzes)
    setFormData({
      pertanyaan: "",
      jawaban: ["", "", "", ""],
      jawabanBenar: 0,
      penjelasan: "",
    })
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">
        {editingId ? "✏️ Edit Pertanyaan" : "➕ Tambah Pertanyaan Baru"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Pertanyaan */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Pertanyaan</label>
          <textarea
            name="pertanyaan"
            value={formData.pertanyaan}
            onChange={handleInputChange}
            placeholder="Masukkan pertanyaan di sini..."
            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-slate-700 dark:text-white"
            rows={3}
          />
        </div>

        {/* Jawaban */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Pilihan Jawaban</label>
          <div className="space-y-3">
            {formData.jawaban.map((jawaban, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="radio"
                  name="jawabanBenar"
                  checked={formData.jawabanBenar === index}
                  onChange={() => handleCorrectAnswerChange(index)}
                  className="w-5 h-5 text-blue-600"
                />
                <span className="text-gray-600 dark:text-gray-400 font-semibold min-w-8">
                  {String.fromCharCode(65 + index)}.
                </span>
                <input
                  type="text"
                  value={jawaban}
                  onChange={(e) => handleAnswerChange(index, e.target.value)}
                  placeholder={`Jawaban ${String.fromCharCode(65 + index)}`}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-slate-700 dark:text-white"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Penjelasan */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Penjelasan (Opsional)
          </label>
          <textarea
            name="penjelasan"
            value={formData.penjelasan}
            onChange={handleInputChange}
            placeholder="Berikan penjelasan tentang jawaban yang benar..."
            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-slate-700 dark:text-white"
            rows={3}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200"
          >
            {editingId ? "💾 Simpan Perubahan" : "➕ Tambah Pertanyaan"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-300 hover:bg-gray-400 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-800 dark:text-white font-bold py-2 px-4 rounded-lg transition-all duration-200"
          >
            ❌ Batal
          </button>
        </div>
      </form>
    </div>
  )
}
