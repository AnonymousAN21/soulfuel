"use client"

interface ResultsScreenProps {
  score: number
  total: number
  onRestart: () => void
}

export default function ResultsScreen({ score, total, onRestart }: ResultsScreenProps) {
  const percentage = (score / total) * 100
  const getMessage = () => {
    if (percentage === 100) return "🌟 Sempurna! Anda menguasai Alkitab!"
    if (percentage >= 80) return "👏 Luar biasa! Skor yang sangat bagus!"
    if (percentage >= 60) return "✅ Bagus! Terus belajar dan tingkatkan pengetahuan Anda"
    if (percentage >= 40) return "📚 Anda sudah mengerti. Pelajari lebih lanjut"
    return "💪 Jangan menyerah! Coba lagi untuk hasil yang lebih baik"
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-12 max-w-md w-full text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 mb-6">
            <span className="text-5xl font-bold text-white">{Math.round(percentage)}%</span>
          </div>
          <h2 className="text-3xl font-bold text-blue-900 dark:text-white mb-2">Hasil Akhir</h2>
          <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
            {score} dari {total} benar
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">{getMessage()}</p>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 mb-3"
        >
          🔄 Coba Lagi
        </button>
        <button
          onClick={() => window.location.reload()}
          className="w-full bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-800 dark:text-white font-bold py-3 px-4 rounded-lg transition-all duration-200"
        >
          🏠 Ke Beranda
        </button>
      </div>
    </div>
  )
}
