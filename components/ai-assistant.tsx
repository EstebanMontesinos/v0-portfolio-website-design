"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { useLanguage } from "@/lib/language-context"
import { MessageCircle, X, Send, Bot, User, Sparkles, Calendar, ChevronRight, AlertCircle } from "lucide-react"

export function AIAssistant() {
  const { language, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [showScheduler, setShowScheduler] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ 
      api: "/api/chat",
      body: { language }
    }),
    onError: (err) => {
      console.error("Chat error:", err)
      setError(language === "es" 
        ? "El asistente AI no esta disponible en este momento. Por favor intente mas tarde o use el formulario de contacto."
        : "AI assistant is not available right now. Please try again later or use the contact form."
      )
    },
  })

  const isLoading = status === "streaming" || status === "submitted"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    setError(null)
    sendMessage({ text: input })
    setInput("")
  }

  const handleSuggestedQuestion = (question: string) => {
    setError(null)
    sendMessage({ text: question })
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-105 transition-all ${
          isOpen ? "hidden" : "flex"
        } items-center gap-2`}
      >
        <MessageCircle size={24} />
        <span className="hidden md:inline font-medium">AI Assistant</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[95vw] max-w-md h-[600px] max-h-[80vh] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-foreground/20 rounded-lg">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-semibold">{t.chat.title}</h3>
                <p className="text-xs opacity-80">{t.chat.subtitle}</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-primary-foreground/20 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Initial greeting */}
            {messages.length === 0 && (
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Bot className="text-primary" size={16} />
                  </div>
                  <div className="bg-secondary rounded-2xl rounded-tl-sm p-3 max-w-[85%]">
                    <p className="text-sm text-foreground">{t.chat.greeting}</p>
                  </div>
                </div>

                {/* Suggested questions */}
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Sparkles size={12} />
                    Suggested questions:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {t.chat.suggestedQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestedQuestion(question)}
                        className="text-xs px-3 py-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors text-left"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick action - Schedule meeting */}
                <button
                  onClick={() => setShowScheduler(true)}
                  className="w-full flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-xl hover:bg-primary/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="text-primary" size={18} />
                    <span className="text-sm font-medium">{t.scheduler.title}</span>
                  </div>
                  <ChevronRight className="text-muted-foreground" size={16} />
                </button>
              </div>
            )}

            {/* Chat messages */}
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/10"
                  }`}
                >
                  {message.role === "user" ? (
                    <User size={16} />
                  ) : (
                    <Bot className="text-primary" size={16} />
                  )}
                </div>
                <div
                  className={`rounded-2xl p-3 max-w-[85%] ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-secondary rounded-tl-sm"
                  }`}
                >
                  {message.parts.map((part, index) => {
                    if (part.type === "text") {
                      return (
                        <p key={index} className="text-sm whitespace-pre-wrap">
                          {part.text}
                        </p>
                      )
                    }
                    return null
                  })}
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex gap-3">
                <div className="shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bot className="text-primary" size={16} />
                </div>
                <div className="bg-secondary rounded-2xl rounded-tl-sm p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="flex gap-3">
                <div className="shrink-0 w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center">
                  <AlertCircle className="text-red-500" size={16} />
                </div>
                <div className="bg-red-500/10 border border-red-500/20 rounded-2xl rounded-tl-sm p-3 max-w-[85%]">
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chat.placeholder}
                disabled={isLoading}
                className="flex-1 px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Meeting Scheduler Modal */}
      {showScheduler && (
        <MeetingScheduler onClose={() => setShowScheduler(false)} />
      )}
    </>
  )
}

function MeetingScheduler({ onClose }: { onClose: () => void }) {
  const { language, t } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    duration: "60",
    topic: "",
  })
  const [availableSlots, setAvailableSlots] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [aiSuggestion, setAiSuggestion] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isBooked, setIsBooked] = useState(false)

  const fetchSlots = async (date: string) => {
    setLoadingSlots(true)
    try {
      const response = await fetch(`/api/scheduler?date=${date}`)
      const data = await response.json()
      setAvailableSlots(data.slots || [])
    } catch (error) {
      console.error("Error fetching slots:", error)
    } finally {
      setLoadingSlots(false)
    }
  }

  const getAiSuggestion = async () => {
    try {
      const response = await fetch("/api/scheduler", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: formData.topic,
          preferredTime: formData.time,
          language,
        }),
      })
      const data = await response.json()
      setAiSuggestion(data.suggestion)
    } catch (error) {
      console.error("Error getting AI suggestion:", error)
    }
  }

  const handleDateChange = (date: string) => {
    setFormData((prev) => ({ ...prev, date, time: "" }))
    fetchSlots(date)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/scheduler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, language }),
      })

      if (response.ok) {
        setIsBooked(true)
      }
    } catch (error) {
      console.error("Error booking meeting:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Get minimum date (tomorrow)
  const minDate = new Date()
  minDate.setDate(minDate.getDate() + 1)
  const minDateStr = minDate.toISOString().split("T")[0]

  if (isBooked) {
    return (
      <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="text-green-500" size={32} />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">{t.scheduler.booked}</h3>
          <p className="text-muted-foreground mb-6">{t.scheduler.confirmation}</p>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-foreground">{t.scheduler.title}</h3>
            <p className="text-sm text-muted-foreground">{t.scheduler.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t.scheduler.yourName}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t.scheduler.yourEmail}
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              {t.scheduler.selectDate}
            </label>
            <input
              type="date"
              required
              min={minDateStr}
              value={formData.date}
              onChange={(e) => handleDateChange(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {formData.date && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t.scheduler.availableSlots}
              </label>
              {loadingSlots ? (
                <p className="text-sm text-muted-foreground">{t.common.loading}</p>
              ) : availableSlots.length === 0 ? (
                <p className="text-sm text-muted-foreground">{t.scheduler.noSlots}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, time: slot }))}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        formData.time === slot
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary hover:bg-secondary/80"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              {t.scheduler.duration}
            </label>
            <select
              value={formData.duration}
              onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
              className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="30">30 {t.scheduler.minutes}</option>
              <option value="60">60 {t.scheduler.minutes}</option>
              <option value="90">90 {t.scheduler.minutes}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              {t.scheduler.meetingTopic}
            </label>
            <textarea
              value={formData.topic}
              onChange={(e) => setFormData((prev) => ({ ...prev, topic: e.target.value }))}
              placeholder={t.scheduler.topicPlaceholder}
              rows={3}
              className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>

          {formData.topic && (
            <button
              type="button"
              onClick={getAiSuggestion}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium hover:bg-primary/20 transition-colors"
            >
              <Sparkles size={16} />
              {t.scheduler.suggestTime}
            </button>
          )}

          {aiSuggestion && (
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-xl">
              <p className="text-sm text-foreground flex items-start gap-2">
                <Sparkles className="text-primary shrink-0 mt-0.5" size={14} />
                {aiSuggestion}
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-secondary text-foreground rounded-xl font-medium hover:opacity-80 transition-opacity"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !formData.name || !formData.email || !formData.date || !formData.time}
              className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t.scheduler.booking : t.scheduler.book}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
