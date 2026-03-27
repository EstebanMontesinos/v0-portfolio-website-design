"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { Quote, Star, Send, User, Building, Calendar } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Operations",
    company: "Solairus Aviation",
    content: "Esteban transformed our month-end reporting process from a two-week ordeal into a streamlined 6-hour workflow. His technical expertise combined with his understanding of business needs made him an invaluable partner. The automation solutions he delivered continue to save us significant time and resources.",
    rating: 5,
    date: "2024",
  },
  {
    name: "Michael Rodriguez",
    role: "Director of IT",
    company: "Fortune 500 Client",
    content: "Working with Esteban at Deloitte was exceptional. His ability to quickly understand complex business processes and translate them into effective automation solutions is remarkable. He generated over $65K in revenue within his first month through his demo presentations alone.",
    rating: 5,
    date: "2019",
  },
  {
    name: "Jennifer Walsh",
    role: "HR Director",
    company: "Solairus Aviation",
    content: "The HR Identity Integration Pipeline Esteban built reduced our sync process from 7 minutes to under 45 seconds. His attention to security and compliance, combined with his technical skills, ensured a seamless integration between our HRIS and identity systems.",
    rating: 5,
    date: "2023",
  },
  {
    name: "David Kim",
    role: "CFO",
    company: "Enterprise Client",
    content: "Esteban&apos;s benefits reconciliation engine has saved us approximately $30,000 annually by eliminating billing discrepancies. His systematic approach to problem-solving and his ability to deliver measurable ROI makes him a standout consultant.",
    rating: 5,
    date: "2024",
  },
]

export default function RecommendationsPage() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    company: "",
    content: "",
    rating: 5,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would submit to an API
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", role: "", company: "", content: "", rating: 5 })
    }, 3000)
  }

  return (
    <div className="relative min-h-screen">
      <VideoBackground videoId="9HaU8NjH7bI" />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
        {/* Header Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Testimonials
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              Client Recommendations
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hear from clients and colleagues about their experience working with me 
              on automation, system architecture, and digital transformation projects.
            </p>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors relative"
              >
                <Quote className="absolute top-6 right-6 text-primary/20" size={48} />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-primary fill-primary" size={16} />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <Building size={12} />
                      <span>{testimonial.company}</span>
                      <span className="mx-1">•</span>
                      <Calendar size={12} />
                      <span>{testimonial.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Submit Recommendation Form */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
                Share Your Experience
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Have we worked together? I&apos;d love to hear about your experience.
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="text-green-500" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Thank You!
                  </h3>
                  <p className="text-muted-foreground">
                    Your recommendation has been submitted for review.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Role
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="Director of Engineering"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="Acme Corporation"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Rating
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            size={24}
                            className={`${
                              star <= formData.rating
                                ? "text-primary fill-primary"
                                : "text-muted-foreground"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Recommendation
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      placeholder="Share your experience working with Esteban..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Submit Recommendation
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
        <Footer />
      </div>
    </div>
  )
}
