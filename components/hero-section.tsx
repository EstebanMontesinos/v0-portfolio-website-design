"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { language, t } = useLanguage()
  
  const stats = language === "es" ? [
    { value: "8+", label: "Años de Experiencia" },
    { value: "$100K+", label: "Ahorros Generados" },
    { value: "~98%", label: "Reporte Mensual Más Rápido" },
    { value: "25+", label: "Proyectos Entregados" },
  ] : [
    { value: "8+", label: "Years Experience" },
    { value: "$100K+", label: "Cost Savings Delivered" },
    { value: "~98%", label: "Faster Month-End Reporting" },
    { value: "25+", label: "Projects Delivered" },
  ]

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
        <div className="flex flex-col items-center text-center mb-12">
          {/* Large Profile Picture - Centered Hero Element */}
          <div className="relative mb-8">
            {/* Decorative ring */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-primary/40 via-primary/20 to-transparent blur-sm" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary/60 to-primary/20" />
            
            {/* Profile image container */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-background shadow-2xl shadow-primary/20">
              <Image
                src="/images/profile.jpg"
                alt="Esteban Montesinos"
                width={320}
                height={320}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            
            {/* Availability indicator */}
            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 flex items-center gap-2 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border shadow-lg">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-medium text-foreground">
                {language === "es" ? "Disponible" : "Available"}
              </span>
            </div>
          </div>
          
          {/* Name and Title */}
          <div className="space-y-3 mb-6">
            <p className="text-primary font-medium tracking-widest uppercase text-sm">
              {t.home.heroSubtitle}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              {t.home.heroTitle}
            </h1>
          </div>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-8">
            {language === "es" 
              ? "8+ años creando soluciones de principio a fin en integracion de IA, automatizacion inteligente, desarrollo full-stack y arquitectura de sistemas. Transformando desafios complejos en exito empresarial medible."
              : "8+ years crafting end-to-end solutions in AI integration, intelligent automation, full-stack development, and system architecture. Transforming complex challenges into measurable business success."}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
            >
              {t.home.viewProjects}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-border bg-background/50 backdrop-blur-sm text-foreground px-8 py-3.5 rounded-full font-medium hover:bg-secondary transition-colors"
            >
              {t.home.contactMe}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-5 md:p-6 text-center"
            >
              <p className="text-2xl md:text-3xl font-bold text-primary mb-1">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
