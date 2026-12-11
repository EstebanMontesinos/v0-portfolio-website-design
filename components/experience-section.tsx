"use client"

import { Briefcase, Calendar, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

const experiences = {
  en: [
    {
      period: "Jul 2022 — Present",
      title: "Founder & CEO | Principal Consultant & Project Manager",
      company: "Spark Byte Solutions",
      location: "Remote",
      description:
        "Founded and led a consulting firm delivering automation, orchestration, and AI-enabled business solutions across operations, finance, and identity systems. Generated six-figure annual cost savings by redesigning workflows and implementing end-to-end automation and data integration solutions.",
      skills: ["AI Integration", "Workflow Orchestration", "Data Pipelines", "Project Management"],
      highlights: [
        "Six-figure annual cost savings for clients",
        "Full lifecycle delivery (requirements → modeling → orchestration → deployment)",
        "Strategic partner translating operational use cases into scalable systems",
      ],
    },
    {
      period: "Jun 2020 — Mar 2026",
      title: "Senior Automation Software Engineer | Technical Project Manager",
      company: "Solairus Aviation",
      location: "Irvine, CA",
      description:
        "Served as primary technical owner designing and deploying automation and integration systems across operations, finance, and compliance. Built orchestrated workflows and data pipelines connecting enterprise systems, automation platforms, and APIs.",
      skills: ["Workflow Automation", "API Integration", "Data Pipelines", "Process Optimization"],
      highlights: [
        "Primary technical owner across full lifecycle development",
        "Automated reporting, risk analysis, and business workflows",
        "Designed data validation and transformation layers",
      ],
    },
    {
      period: "Oct 2018 — May 2020",
      title: "VP Robotics Department | Robotics Software Developer",
      company: "Western Colorado University",
      location: "Gunnison, CO",
      description:
        "Led a team of 5 engineers to design and deliver a robotics system from concept through deployment. Developed and tested software for robotic and embedded systems. Managed project planning, timelines, milestones, architecture, integration, and testing.",
      skills: ["Leadership", "Robotics", "System Design", "Embedded Systems", "Team Management"],
      highlights: [
        "Led team of 5 engineers",
        "Full system architecture ownership",
        "Developed robotic and embedded software",
      ],
    },
    {
      period: "Jun 2019 — Dec 2019",
      title: "Business Process Solutions Analyst",
      company: "Deloitte",
      location: "Los Angeles, CA",
      description:
        "Generated $65K+ revenue within first month by designing and presenting automation-driven solutions. Built production-ready automation demo contributing to nationwide adoption across enterprise clients.",
      skills: ["Automation Solutions", "Sales", "Consulting", "Enterprise Clients"],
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
      title: "Fundador y CEO | Consultor Principal y Gerente de Proyectos",
      company: "Spark Byte Solutions",
      location: "Remoto",
      description:
        "Funde y lidere una firma de consultoria que entrega soluciones empresariales de automatizacion, orquestacion e IA en operaciones, finanzas y sistemas de identidad. Genere ahorros anuales de seis cifras rediseñando flujos de trabajo e implementando soluciones de automatizacion e integracion de datos de principio a fin.",
      skills: ["Integracion IA", "Orquestacion de Flujos", "Pipelines de Datos", "Gestion de Proyectos"],
      highlights: [
        "Ahorros anuales de seis cifras para clientes",
        "Entrega de ciclo completo (requisitos → modelado → orquestacion → despliegue)",
        "Socio estrategico traduciendo casos de uso operativos en sistemas escalables",
      ],
    },
    {
      period: "Jun 2020 — Mar 2026",
      title: "Ingeniero Senior de Automatizacion | Gerente Tecnico de Proyectos",
      company: "Solairus Aviation",
      location: "Irvine, CA",
      description:
        "Servi como propietario tecnico principal diseñando y desplegando sistemas de automatizacion e integracion en operaciones, finanzas y cumplimiento. Construi flujos de trabajo orquestados y pipelines de datos conectando sistemas empresariales, plataformas de automatizacion y APIs.",
      skills: ["Automatizacion de Flujos", "Integracion API", "Pipelines de Datos", "Optimizacion de Procesos"],
      highlights: [
        "Propietario tecnico principal en todo el ciclo de desarrollo",
        "Automatice reportes, analisis de riesgos y flujos de negocio",
        "Diseñe capas de validacion y transformacion de datos",
      ],
    },
    {
      period: "Oct 2018 — May 2020",
      title: "VP Departamento de Robotica | Desarrollador de Software de Robotica",
      company: "Western Colorado University",
      location: "Gunnison, CO",
      description:
        "Lidere un equipo de 5 ingenieros para diseñar y entregar un sistema robotico desde el concepto hasta el despliegue. Desarrolle y probe software para sistemas roboticos y embebidos. Gestione planificacion de proyectos, cronogramas, hitos, arquitectura, integracion y pruebas.",
      skills: ["Liderazgo", "Robotica", "Diseño de Sistemas", "Sistemas Embebidos", "Gestion de Equipos"],
      highlights: [
        "Lidere equipo de 5 ingenieros",
        "Propiedad completa de arquitectura del sistema",
        "Desarrolle software robotico y embebido",
      ],
    },
    {
      period: "Jun 2019 — Dic 2019",
      title: "Analista de Soluciones de Procesos de Negocio",
      company: "Deloitte",
      location: "Los Angeles, CA",
      description:
        "Genere $65K+ de ingresos en el primer mes diseñando y presentando soluciones de automatizacion. Construi demo de automatizacion listo para produccion que contribuyo a la adopcion nacional en clientes empresariales.",
      skills: ["Soluciones de Automatizacion", "Ventas", "Consultoria", "Clientes Empresariales"],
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
    description: "Over eight years of progressive experience spanning automation, AI integration, full-stack development, and technical leadership across multiple industries.",
    viewFullResume: "View Full Resume",
  },
  es: {
    careerJourney: "Trayectoria Profesional",
    professionalExperience: "Experiencia Profesional",
    description: "Mas de ocho años de experiencia progresiva abarcando automatizacion, integracion de IA, desarrollo full-stack y liderazgo tecnico en multiples industrias.",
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
