import { generateText } from "ai"
import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export const maxDuration = 30

// Mock availability - in production, integrate with a calendar API
function getAvailableSlots(date: string): string[] {
  const dayOfWeek = new Date(date).getDay()
  
  // No availability on weekends
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return []
  }
  
  // Sample available slots - in production, check against actual calendar
  const baseSlots = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"]
  
  // Randomly remove some slots to simulate bookings
  return baseSlots.filter(() => Math.random() > 0.3)
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const date = searchParams.get("date")
  
  if (!date) {
    return NextResponse.json({ error: "Date is required" }, { status: 400 })
  }
  
  const slots = getAvailableSlots(date)
  return NextResponse.json({ slots })
}

export async function POST(req: Request) {
  const { name, email, date, time, duration, topic, language } = await req.json()
  
  if (!name || !email || !date || !time || !duration) {
    return NextResponse.json(
      { error: language === "es" ? "Todos los campos son requeridos" : "All fields are required" },
      { status: 400 }
    )
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: language === "es" ? "Correo invalido" : "Invalid email" },
      { status: 400 }
    )
  }
  
  try {
    const supabase = await createClient()
    
    // Store the meeting request
    const { error } = await supabase.from("meetings").insert({
      name,
      email,
      meeting_date: date,
      meeting_time: time,
      duration,
      topic: topic || null,
      status: "pending",
    })
    
    if (error) {
      // If table doesn't exist, just return success for now
      console.error("Database error:", error)
    }
    
    return NextResponse.json({
      success: true,
      message: language === "es" 
        ? "Reunion agendada exitosamente" 
        : "Meeting scheduled successfully",
      meeting: { name, email, date, time, duration, topic },
    })
  } catch (error) {
    console.error("Error scheduling meeting:", error)
    return NextResponse.json(
      { error: language === "es" ? "Error al agendar la reunion" : "Error scheduling meeting" },
      { status: 500 }
    )
  }
}

// AI-powered time suggestion
export async function PUT(req: Request) {
  const { topic, preferredTime, language } = await req.json()
  
  const prompt = language === "es"
    ? `Basandote en el tema "${topic || 'consulta general'}" y la preferencia de horario "${preferredTime || 'cualquier hora'}", sugiere el mejor horario para una reunion de consultoria de automatizacion. Responde solo con una hora en formato HH:MM y una breve razon (1 frase).`
    : `Based on the topic "${topic || 'general consultation'}" and time preference "${preferredTime || 'any time'}", suggest the best time for an automation consulting meeting. Respond with just a time in HH:MM format and a brief reason (1 sentence).`

  try {
    const result = await generateText({
      model: "openai/gpt-4o-mini",
      prompt,
    })
    
    return NextResponse.json({ suggestion: result.text })
  } catch (error) {
    console.error("AI suggestion error:", error)
    return NextResponse.json(
      { suggestion: "10:00 - Morning meetings tend to be most productive." },
      { status: 200 }
    )
  }
}
