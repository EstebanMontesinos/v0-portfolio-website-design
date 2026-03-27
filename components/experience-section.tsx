"use client"

import { Briefcase, Calendar, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

const experiences = {
  en: [
    {
      period: "Jul 2022 — Present",
      title: "Founder & Principal Consultant (CEO)",
      company: "Spark Byte Solutions",
      location: "Remote",
      description:
        "Founded and led a consulting firm delivering automation-driven and AI-powered business solutions. Generated six-figure annual cost savings for enterprise clients, including Solairus Aviation. Pioneered AI integration strategies including LLM implementation, prompt engineering, and intelligent automation.",
      skills: ["AI Integration", "LLMs", "Prompt Engineering", "Automation", "Consulting"],
      highlights: [
        "Six-figure annual cost savings for clients",
        "Full lifecycle delivery of production-grade solutions",
        "Strategic partner to executive stakeholders",
      ],
    },
    {
      period: "Jun 2020 — Jun 2022",
      title: "Senior Automation & Systems Software Engineer",
      company: "Solairus Aviation",
      location: "Irvine, CA",
      description:
        "Led enterprise automation and integration solutions supporting operations, finance, and compliance. Served as primary technical owner across full lifecycle development. Re-engineered processes through API-driven automation improving scalability and governance.",
      skills: ["Automation Frameworks", "API Integration", "System Architecture", "Data Pipelines"],
      highlights: [
        "98% runtime improvement on critical processes",
        "Built HR identity integration pipelines",
        "Migrated 100K+ records with 99.6% success rate",
      ],
    },
    {
      period: "Jan 2020 — May 2020",
      title: "Head Robotics Department",
      company: "Western Colorado University",
      location: "Gunnison, CO",
      description:
        "Led a team of 5 engineers to design and deliver a complete robotics system. Managed project planning, timelines, and milestones. Oversaw system architecture, integration, and testing.",
      skills: ["Leadership", "Robotics", "System Design", "Team Management"],
      highlights: [
        "Led team of 5 engineers",
        "Full system architecture ownership",
        "On-time project delivery",
      ],
    },
    {
      period: "Jun 2019 — Dec 2019",
      title: "Business Process Solutions Analyst (RPA)",
      company: "Deloitte",
      location: "Los Angeles, CA",
      description:
        "Generated $65K+ revenue within first month through automation solution sales. Developed demo contributing to nationwide adoption. Supported Fortune 500 client engagements.",
      skills: ["Automation Frameworks", "Process Automation", "Sales", "Consulting"],
      highlights: [
        "$65K+ revenue in first month",
        "Nationwide demo adoption",
        "Fortune 500 client support",
      ],
    },
  ],
  es: [
    {
      period: "Jul 2022 — Presente",
      title: "Fundador y Consultor Principal (CEO)",
      company: "Spark Byte Solutions",
      location: "Remoto",
      description:
        "Funde y lidere una firma de consultoria que entrega soluciones empresariales impulsadas por automatizacion e IA. Genere ahorros anuales de seis cifras para clientes empresariales, incluyendo Solairus Aviation. Pionero en estrategias de integracion de IA incluyendo implementacion de LLMs, ingenieria de prompts y automatizacion inteligente.",
      skills: ["Integracion IA", "LLMs", "Ingenieria de Prompts", "Automatizacion", "Consultoria"],
      highlights: [
        "Ahorros anuales de seis cifras para clientes",
        "Entrega de ciclo completo de soluciones de produccion",
        "Socio estrategico de ejecutivos",
      ],
    },
    {
      period: "Jun 2020 — Jun 2022",
      title: "Ingeniero Senior de Automatizacion y Sistemas",
      company: "Solairus Aviation",
      location: "Irvine, CA",
      description:
        "Lidere soluciones de automatizacion e integracion empresarial apoyando operaciones, finanzas y cumplimiento. Fui el propietario tecnico principal durante todo el ciclo de desarrollo. Rediseñe procesos a traves de automatizacion basada en APIs mejorando escalabilidad y gobernanza.",
      skills: ["Frameworks de Automatizacion", "Integracion API", "Arquitectura de Sistemas", "Pipelines de Datos"],
      highlights: [
        "98% de mejora en tiempo de ejecucion de procesos criticos",
        "Construi pipelines de integracion de identidad HR",
        "Migre 100K+ registros con 99.6% de exito",
      ],
    },
    {
      period: "Ene 2020 — May 2020",
      title: "Jefe del Departamento de Robotica",
      company: "Western Colorado University",
      location: "Gunnison, CO",
      description:
        "Lidere un equipo de 5 ingenieros para diseñar y entregar un sistema robotico completo. Gestione planificacion de proyectos, cronogramas e hitos. Supervise arquitectura del sistema, integracion y pruebas.",
      skills: ["Liderazgo", "Robotica", "Diseño de Sistemas", "Gestion de Equipos"],
      highlights: [
        "Lidere equipo de 5 ingenieros",
        "Propiedad completa de arquitectura del sistema",
        "Entrega del proyecto a tiempo",
      ],
    },
    {
      period: "Jun 2019 — Dic 2019",
      title: "Analista de Soluciones de Procesos de Negocio (RPA)",
      company: "Deloitte",
      location: "Los Angeles, CA",
      description:
        "Genere $65K+ de ingresos en el primer mes a traves de ventas de soluciones de automatizacion. Desarrolle demo que contribuyo a la adopcion nacional. Apoye compromisos con clientes Fortune 500.",
      skills: ["Frameworks de Automatizacion", "Automatizacion de Procesos", "Ventas", "Consultoria"],
      highlights: [
        "$65K+ de ingresos en el primer mes",
        "Adopcion nacional del demo",
        "Soporte a clientes Fortune 500",
      ],
    },
  ],
}

const sectionText = {
  en: {
    careerJourney: "Career Journey",
    professionalExperience: "Professional Experience",
    description: "Over six years of progressive experience spanning automation, AI integration, full-stack development, and technical leadership across multiple industries.",
    viewFullResume: "View Full Resume",
  },
  es: {
    careerJourney: "Trayectoria Profesional",
    professionalExperience: "Experiencia Profesional",
    description: "Mas de seis años de experiencia progresiva abarcando automatizacion, integracion de IA, desarrollo full-stack y liderazgo tecnico en multiples industrias.",
    viewFullResume: "Ver Curriculum Completo",
  },
}

export function ExperienceSection() {
  const { language } = useLanguage()
  const text = sectionText[language]
  const experienceList = experiences[language]

  return (
    <section className="py-24 bg-card/30">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="space-y-4">
            <p className="text-primary font-medium tracking-wide uppercase text-sm">
              {text.careerJourney}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              {text.professionalExperience}
            </h2>
            <p className="text-muted-foreground max-w-xl">
              {text.description}
            </p>
          </div>
          <Link 
            href="/about" 
            className="inline-flex items-center gap-2 text-primary hover:underline underline-offset-4 font-medium shrink-0"
          >
            {text.viewFullResume}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-[100px] top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-6">
            {experienceList.map((exp, index) => (
              <div
                key={index}
                className="group relative grid md:grid-cols-[100px_1fr] gap-6"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex items-start justify-end pt-2">
                  <div className="relative">
                    <div className="w-3 h-3 bg-primary rounded-full translate-x-[6.5px]" />
                  </div>
                </div>

                {/* Card */}
                <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                    <div className="space-y-1">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="flex items-center gap-1 text-primary font-medium">
                          <Briefcase size={14} />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full shrink-0">
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-xs px-2 py-1 bg-primary/5 text-foreground rounded border border-border"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
