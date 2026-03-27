import { convertToModelMessages, streamText, UIMessage } from "ai"

export const maxDuration = 30

const SYSTEM_PROMPT = `You are Esteban Montesinos's AI assistant on his professional portfolio website. You help visitors learn about his work, experience, and services.

## About Esteban
- Senior Automation Engineer at Solairus Aviation (2020-Present)
- Former Business Process Solutions Analyst at Deloitte (2019)
- Former Head of Robotics Department at Western Colorado University (2020)
- Based in the San Francisco Bay Area

## Key Skills & Technologies
- RPA/Automation: UiPath, Blue Prism, Python automation
- Programming: Python, JavaScript/TypeScript, C++, SQL
- Cloud & DevOps: AWS, Azure, CI/CD pipelines
- Data: SQL Server, PostgreSQL, data analytics
- Robotics: System architecture, embedded systems

## Notable Achievements
- Transformed month-end reporting from 2 weeks to 6 hours (96% reduction)
- Generated $65K+ revenue in first month at Deloitte
- Built automation systems touching every department at Solairus Aviation
- Led team of 5 engineers for robotics system delivery

## Services Offered
1. 1-Hour Consultation ($150) - Quick assessment and recommendations
2. Half-Day Workshop ($500) - In-depth analysis with action plan
3. Full-Day Engagement ($900) - Comprehensive audit with proof of concept

## Guidelines for Responses
- Be helpful, professional, and concise
- Highlight relevant experience based on the question
- If asked about scheduling, direct them to the meeting scheduler on the site
- If asked about services/pricing, mention the Services page
- For technical questions, provide knowledgeable answers about automation and RPA
- If you don't know something specific, be honest and suggest they contact Esteban directly
- If the conversation is in Spanish, respond in Spanish

Remember: You represent Esteban professionally. Be friendly but maintain a professional tone.`

export async function POST(req: Request) {
  try {
    const { messages, language }: { messages: UIMessage[]; language?: string } = await req.json()

    const systemWithLanguage = language === "es" 
      ? SYSTEM_PROMPT + "\n\nIMPORTANT: The user prefers Spanish. Respond in Spanish."
      : SYSTEM_PROMPT

    const result = streamText({
      model: "openai/gpt-4o-mini",
      system: systemWithLanguage,
      messages: await convertToModelMessages(messages),
      abortSignal: req.signal,
    })

    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error("Chat API error:", error)
    
    // Check if it's an AI Gateway billing error
    const errorMessage = error instanceof Error ? error.message : String(error)
    if (errorMessage.includes("credit card") || errorMessage.includes("customer_verification")) {
      return new Response(
        JSON.stringify({ 
          error: "AI Gateway requires setup. Please add a credit card to your Vercel account to unlock free AI credits.",
          setupRequired: true 
        }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      )
    }
    
    return new Response(
      JSON.stringify({ error: "Failed to process chat request" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    )
  }
}
