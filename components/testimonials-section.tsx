"use client"

import Link from "next/link"
import { ArrowRight, Quote } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const quotes = {
  en: [
    {
      name: "Jeff Ritzinger",
      role: "Vice President of IT, Solairus Aviation",
      content:
        "He was one of the strongest engineers on my team. His expertise in automation, system integration, and software development consistently produced solutions that were well architected, scalable, and built to last. I would not hesitate to hire him again.",
    },
    {
      name: "John King",
      role: "President, Solairus Aviation",
      content:
        "The processes he designed and built touched virtually every aspect of our organization: flight operations, HR, logistics and accounting. In every case, he followed the project from user requirements through system design, implementation, testing and integration into production.",
    },
  ],
  es: [
    {
      name: "Jeff Ritzinger",
      role: "Vicepresidente de TI, Solairus Aviation",
      content:
        "Fue uno de los ingenieros mas fuertes de mi equipo. Su experiencia en automatizacion, integracion de sistemas y desarrollo de software consistentemente produjo soluciones bien arquitecturadas, escalables y construidas para durar. No dudaria en contratarlo de nuevo.",
    },
    {
      name: "John King",
      role: "Presidente, Solairus Aviation",
      content:
        "Los procesos que diseño y construyo tocaron virtualmente cada aspecto de nuestra organizacion: operaciones de vuelo, RH, logistica y contabilidad. En cada caso, siguio el proyecto desde los requisitos del usuario hasta el diseño del sistema, implementacion, pruebas e integracion en produccion.",
    },
  ],
}

export function TestimonialsSection() {
  const { language } = useLanguage()
  const items = quotes[language === "es" ? "es" : "en"]

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-primary font-medium tracking-wide uppercase text-sm mb-3">
          {language === "es" ? "Recomendaciones" : "Recommendations"}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          {language === "es" ? "Lo que dicen de mi trabajo" : "What leaders say about my work"}
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((q) => (
          <figure key={q.name} className="bg-card border border-border rounded-2xl p-8 flex flex-col">
            <Quote className="text-primary mb-4" size={28} />
            <blockquote className="text-muted-foreground leading-relaxed flex-1">&ldquo;{q.content}&rdquo;</blockquote>
            <figcaption className="mt-6">
              <p className="font-semibold text-foreground">{q.name}</p>
              <p className="text-sm text-muted-foreground">{q.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="text-center mt-8">
        <Link
          href="/recommendations"
          className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
        >
          {language === "es" ? "Ver todas las recomendaciones" : "Read all recommendations"}
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
