"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* YouTube Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-background/80 z-10" />
        <iframe
          src="https://www.youtube.com/embed/9HaU8NjH7bI?autoplay=1&mute=1&loop=1&playlist=9HaU8NjH7bI&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&disablekb=1"
          title="Background Video"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[180%] min-w-[100vw] min-h-[100vh] pointer-events-none"
          style={{ border: 'none' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-6xl px-6 py-20 pt-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative shrink-0">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-lg shadow-primary/10">
                    <Image
                      src="/images/profile.jpg"
                      alt="Esteban Montesinos"
                      width={160}
                      height={160}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-background" title="Available for work" />
                </div>
                <div>
                  <p className="text-primary font-medium tracking-wide uppercase text-sm mb-1">
                    Software Engineer & Business Consultant
                  </p>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
                    Esteban Montesinos
                  </h1>
                </div>
              </div>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                6+ years crafting end-to-end solutions in AI integration, intelligent automation, 
                full-stack development, and system architecture. Transforming complex challenges 
                into measurable business success.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                View Projects
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: "6+", label: "Years Experience" },
              { value: "$100K+", label: "Cost Savings Delivered" },
              { value: "98%", label: "Process Improvement" },
              { value: "15+", label: "Enterprise Projects" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-6 text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
