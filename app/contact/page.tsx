"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export default function ContactPage() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const contactMethods = [
    {
      icon: Phone,
      label: t.contact.phone,
      value: "+1 (562) 615-2291",
      href: "tel:+15626152291",
      description: t.contact.phoneDesc,
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: "esteban.montesinos.services@gmail.com",
      href: "mailto:esteban.montesinos.services@gmail.com",
      description: t.contact.emailDesc,
    },
    {
      icon: Linkedin,
      label: t.contact.linkedin,
      value: "linkedin.com/in/edavidmontesinos",
      href: "https://www.linkedin.com/in/edavidmontesinos",
      description: t.contact.linkedinDesc,
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          subject: formData.subject || null,
          message: formData.message,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to send message")
      }

      setSubmitted(true)
      setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" })
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen relative">
      <VideoBackground videoId="9HaU8NjH7bI" opacity={0.85} />
      <Navigation />
      <main className="relative z-10 pt-24 pb-16">
        {/* Header Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              {t.contact.pageLabel}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              {t.contact.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.contact.description}
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method) => (
              <Link
                key={method.label}
                href={method.href}
                target={method.label === t.contact.linkedin ? "_blank" : undefined}
                rel={method.label === t.contact.linkedin ? "noopener noreferrer" : undefined}
                className="group bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <method.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{method.label}</h3>
                    <p className="text-primary text-sm">{method.value}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{t.contact.sendMessage}</h2>
              <p className="text-muted-foreground mb-8">
                {t.contact.sendMessageDesc}
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/50">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <MapPin className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{t.contact.location}</h3>
                    <p className="text-muted-foreground text-sm">
                      {t.contact.locationValue}<br />
                      {t.contact.locationRemote}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/50">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <Send className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{t.contact.servicesLabel}</h3>
                    <p className="text-muted-foreground text-sm">
                      {t.contact.servicesAI}<br />
                      {t.contact.servicesAutomation}<br />
                      {t.contact.servicesFullStack}<br />
                      {t.contact.servicesArchitecture}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <div className="p-4 bg-green-500/10 rounded-full mb-6">
                    <CheckCircle className="text-green-500" size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t.contact.messageSent}</h3>
                  <p className="text-muted-foreground mb-6">
                    {t.contact.messageSentDesc}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary hover:underline"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                        {t.contact.firstName} *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                        {t.contact.lastName}
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      {t.contact.emailLabel} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      {t.contact.subject}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Project Inquiry"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      {t.contact.message} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  {error && (
                    <p className="text-red-500 text-sm text-center">{error}</p>
                  )}
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? t.contact.sending : t.contact.sendButton}
                    <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Availability */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {t.contact.availableTitle}
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              {t.contact.availableDesc}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="inline-flex items-center gap-2 text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                {t.contact.availableForHire}
              </span>
              <span className="text-muted-foreground">|</span>
              <span className="text-sm text-muted-foreground">
                {t.contact.remoteOnsite}
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
