import { writeFile } from "fs/promises"
import { join } from "path"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { quizzes } = await request.json()
    const filePath = join(process.cwd(), "public", "quiz-data.json")

    // Write updated data to JSON file
    await writeFile(filePath, JSON.stringify({ quizzes }, null, 2), "utf-8")

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating quiz:", error)
    return NextResponse.json({ error: "Failed to update quiz" }, { status: 500 })
  }
}
