"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { ArrowRight, Calendar, Clock, TrendingUp, DollarSign, Zap, BarChart3 } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

const caseStudies = {
  en: [
    {
      slug: "automated-payroll-processing",
      title: "How I Automated Payroll Processing and Saved a Client $80K Annually",
      excerpt: "A deep dive into building an end-to-end payroll automation system that eliminated 40+ hours of manual work per week.",
      category: "Workflow Automation",
      readTime: "8 min read",
      date: "2024",
      metrics: [
        { label: "Annual Savings", value: "$80K+" },
        { label: "Hours Saved Weekly", value: "40+" },
        { label: "Error Reduction", value: "99%" },
      ],
      tags: ["Python", "API Integration", "Data Pipelines"],
    },
    {
      slug: "security-alerting-optimization",
      title: "Reducing False Positives in Security Alerting by 85%",
      excerpt: "How intelligent correlation of data sources transformed a security team's effectiveness and reduced alert fatigue.",
      category: "AI Integration",
      readTime: "6 min read",
      date: "2024",
      metrics: [
        { label: "False Positives Reduced", value: "85%" },
        { label: "Response Time", value: "-60%" },
        { label: "Team Efficiency", value: "+40%" },
      ],
      tags: ["Automation", "Security", "Data Analysis"],
    },
    {
      slug: "flight-operations-automation",
      title: "Revolutionizing Flight Operations: From Manual to Automated",
      excerpt: "Building automation systems that touched every aspect of aviation operations - from scheduling to compliance reporting.",
      category: "Enterprise Automation",
      readTime: "10 min read",
      date: "2023",
      metrics: [
        { label: "Processes Automated", value: "50+" },
        { label: "Time Savings", value: "500hrs/mo" },
        { label: "ROI", value: "400%" },
      ],
      tags: ["System Architecture", "API Integration", "Compliance"],
    },
    {
      slug: "llm-integration-customer-support",
      title: "LLM Integration: Automating 70% of Customer Support Queries",
      excerpt: "Implementing an AI-powered support system using LLMs, RAG, and intelligent routing to transform customer experience.",
      category: "AI & LLM",
      readTime: "7 min read",
      date: "2024",
      metrics: [
        { label: "Queries Automated", value: "70%" },
        { label: "Response Time", value: "<30s" },
        { label: "Satisfaction Score", value: "4.8/5" },
      ],
      tags: ["LLM", "RAG", "OpenAI", "LangChain"],
    },
  ],
  es: [
    {
      slug: "automated-payroll-processing",
      title: "Como Automatice el Procesamiento de Nomina y Ahorre $80K Anuales",
      excerpt: "Un analisis profundo sobre la construccion de un sistema de automatizacion de nomina de extremo a extremo que elimino mas de 40 horas de trabajo manual por semana.",
      category: "Automatizacion de Flujos",
      readTime: "8 min lectura",
      date: "2024",
      metrics: [
        { label: "Ahorro Anual", value: "$80K+" },
        { label: "Horas Ahorradas/Semana", value: "40+" },
        { label: "Reduccion de Errores", value: "99%" },
      ],
      tags: ["Python", "Integracion API", "Pipelines de Datos"],
    },
    {
      slug: "security-alerting-optimization",
      title: "Reduciendo Falsos Positivos en Alertas de Seguridad en un 85%",
      excerpt: "Como la correlacion inteligente de fuentes de datos transformo la efectividad de un equipo de seguridad y redujo la fatiga por alertas.",
      category: "Integracion de IA",
      readTime: "6 min lectura",
      date: "2024",
      metrics: [
        { label: "Falsos Positivos Reducidos", value: "85%" },
        { label: "Tiempo de Respuesta", value: "-60%" },
        { label: "Eficiencia del Equipo", value: "+40%" },
      ],
      tags: ["Automatizacion", "Seguridad", "Analisis de Datos"],
    },
    {
      slug: "flight-operations-automation",
      title: "Revolucionando Operaciones de Vuelo: De Manual a Automatizado",
      excerpt: "Construyendo sistemas de automatizacion que tocaron cada aspecto de las operaciones de aviacion - desde programacion hasta reportes de cumplimiento.",
      category: "Automatizacion Empresarial",
      readTime: "10 min lectura",
      date: "2023",
      metrics: [
        { label: "Procesos Automatizados", value: "50+" },
        { label: "Ahorro de Tiempo", value: "500hrs/mes" },
        { label: "ROI", value: "400%" },
      ],
      tags: ["Arquitectura de Sistemas", "Integracion API", "Cumplimiento"],
    },
    {
      slug: "llm-integration-customer-support",
      title: "Integracion LLM: Automatizando 70% de Consultas de Soporte",
      excerpt: "Implementando un sistema de soporte impulsado por IA usando LLMs, RAG y enrutamiento inteligente para transformar la experiencia del cliente.",
      category: "IA y LLM",
      readTime: "7 min lectura",
      date: "2024",
      metrics: [
        { label: "Consultas Automatizadas", value: "70%" },
        { label: "Tiempo de Respuesta", value: "<30s" },
        { label: "Satisfaccion", value: "4.8/5" },
      ],
      tags: ["LLM", "RAG", "OpenAI", "LangChain"],
    },
  ],
}

const pageContent = {
  en: {
    label: "Insights",
    title: "Case Studies & Insights",
    description: "Real-world examples of how AI automation and intelligent systems deliver measurable business impact.",
    featured: "Featured",
    readMore: "Read Case Study",
    viewAll: "View All Case Studies",
    ctaTitle: "Ready to Transform Your Operations?",
    ctaDescription: "Let's discuss how automation and AI can deliver similar results for your business.",
    ctaButton: "Schedule a Consultation",
  },
  es: {
    label: "Perspectivas",
    title: "Casos de Estudio y Perspectivas",
    description: "Ejemplos del mundo real de como la automatizacion con IA y los sistemas inteligentes entregan impacto comercial medible.",
    featured: "Destacado",
    readMore: "Leer Caso de Estudio",
    viewAll: "Ver Todos los Casos",
    ctaTitle: "Listo para Transformar tus Operaciones?",
    ctaDescription: "Hablemos sobre como la automatizacion e IA pueden entregar resultados similares para tu negocio.",
    ctaButton: "Agendar una Consulta",
  },
}

export default function CaseStudiesPage() {
  const { language } = useLanguage()
  const t = pageContent[language]
  const studies = caseStudies[language]
  const featuredStudy = studies[0]
  const otherStudies = studies.slice(1)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <VideoBackground />
      <Navigation />

      <main className="relative z-10 pt-32 pb-24">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-6 mb-16">
          <div className="max-w-3xl">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              {t.label}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              {t.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.description}
            </p>
          </div>
        </section>

        {/* Featured Case Study */}
        <section className="mx-auto max-w-6xl px-6 mb-16">
          <Link href={`/case-studies/${featuredStudy.slug}`} className="block">
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors">
              <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                  {t.featured}
                </span>
                <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                  {featuredStudy.category}
                </span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                {featuredStudy.title}
              </h2>
              
              <p className="text-muted-foreground mb-8 max-w-2xl">
                {featuredStudy.excerpt}
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {featuredStudy.metrics.map((metric, i) => (
                  <div key={i} className="bg-secondary/50 rounded-xl p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {featuredStudy.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {featuredStudy.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {featuredStudy.readTime}
                  </span>
                </div>
              </div>
</div>
            </div>
          </Link>
        </section>

        {/* Other Case Studies Grid */}
        <section className="mx-auto max-w-6xl px-6 mb-16">
          <div className="grid md:grid-cols-3 gap-6">
            {otherStudies.map((study, index) => (
              <Link key={index} href={`/case-studies/${study.slug}`}>
                <article
                  className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-colors h-full"
                >
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">
                    {study.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-2">
                  {study.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {study.excerpt}
                </p>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  {study.metrics.slice(0, 3).map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className="text-sm font-bold text-primary">{metric.value}</div>
                      <div className="text-xs text-muted-foreground truncate">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {study.readTime}
                  </span>
                  <span>{study.date}</span>
                </div>
              </article>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-6xl px-6">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {t.ctaTitle}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t.ctaDescription}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              {t.ctaButton}
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
