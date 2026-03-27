import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { YouTubeEmbed } from "@/components/youtube-embed"
import { Mail, Phone, Linkedin, MapPin, Send } from "lucide-react"
import Link from "next/link"

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (562) 615-2291",
    href: "tel:+15626152291",
    description: "Available Monday to Friday, 9am - 6pm MST",
  },
  {
    icon: Mail,
    label: "Email",
    value: "esteban.montesinos.services@gmail.com",
    href: "mailto:esteban.montesinos.services@gmail.com",
    description: "I typically respond within 24 hours",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/edavidmontesinos",
    href: "https://www.linkedin.com/in/edavidmontesinos",
    description: "Connect with me professionally",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        {/* Header Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Contact
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              Let&apos;s Connect
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you have a project in mind, need consulting services, or just want 
              to discuss technology and business solutions, I&apos;d love to hear from you.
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
                target={method.label === "LinkedIn" ? "_blank" : undefined}
                rel={method.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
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
              <h2 className="text-2xl font-bold text-foreground mb-4">Send a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and I&apos;ll get back to you as soon as possible. 
                I&apos;m interested in consulting opportunities, full-time positions, and 
                collaborative projects.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <MapPin className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Location</h3>
                    <p className="text-muted-foreground text-sm">
                      Based in Colorado, USA<br />
                      Available for remote work worldwide
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <Send className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Services</h3>
                    <p className="text-muted-foreground text-sm">
                      AI Integration & LLM Solutions<br />
                      Intelligent Automation<br />
                      Full-Stack Development<br />
                      System Architecture & Cloud AI
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Project Inquiry"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">
              Learn More About My Work
            </h2>
            <p className="text-muted-foreground">
              See how I approach technology solutions and business challenges
            </p>
          </div>
          <YouTubeEmbed videoId="9HaU8NjH7bI" title="Esteban Montesinos - Professional Overview" />
        </section>

        {/* Availability */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="bg-secondary/30 border border-border rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Currently Available for Projects
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I&apos;m open to consulting engagements, full-time opportunities, and 
              collaborative projects. Let&apos;s discuss how I can help drive your 
              business forward with technology.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="inline-flex items-center gap-2 text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Available for hire
              </span>
              <span className="text-muted-foreground">|</span>
              <span className="text-sm text-muted-foreground">
                Remote & On-site options
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
