"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { GraduationCap, Award, Languages, Briefcase, Brain, Cpu, Cloud, Workflow } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const experiences = [
  {
    period: "Jul 2022 – Present",
    title: { en: "Founder & Principal Consultant (CEO)", es: "Fundador y Consultor Principal (CEO)" },
    company: "Spark Byte Solutions",
    highlights: {
      en: [
        "Founded and led a consulting firm delivering automation-driven and AI-powered business solutions",
        "Generated six-figure annual cost savings for enterprise clients, including Solairus Aviation",
        "Led full lifecycle delivery of scalable, production-grade solutions across finance, operations, and identity systems",
        "Pioneered AI integration strategies including LLM implementation, prompt engineering, and intelligent automation",
        "Acted as a strategic partner to stakeholders, translating business needs into high-impact technical solutions",
      ],
      es: [
        "Funde y lidere una firma de consultoria que entrega soluciones empresariales impulsadas por automatizacion e IA",
        "Genere ahorros anuales de seis cifras para clientes empresariales, incluyendo Solairus Aviation",
        "Lidere la entrega del ciclo de vida completo de soluciones escalables y de nivel de produccion en finanzas, operaciones y sistemas de identidad",
        "Fui pionero en estrategias de integracion de IA incluyendo implementacion de LLM, ingenieria de prompts y automatizacion inteligente",
        "Actue como socio estrategico para los interesados, traduciendo necesidades empresariales en soluciones tecnicas de alto impacto",
      ],
    },
  },
  {
    period: "Jun 2020 – Jun 2022",
    title: { en: "Senior Automation & Systems Software Engineer", es: "Ingeniero Senior de Automatizacion y Sistemas de Software" },
    company: "Solairus Aviation",
    highlights: {
      en: [
        "Led enterprise automation and integration solutions supporting operations, finance, and compliance",
        "Served as primary technical owner across full lifecycle development",
        "Re-engineered processes through API-driven automation improving scalability and governance",
        "Built data pipelines and document processing systems with applied machine learning capabilities",
      ],
      es: [
        "Lidere soluciones de automatizacion e integracion empresarial que apoyan operaciones, finanzas y cumplimiento",
        "Servi como propietario tecnico principal a traves del desarrollo del ciclo de vida completo",
        "Rediseñe procesos a traves de automatizacion basada en API mejorando escalabilidad y gobernanza",
        "Construi pipelines de datos y sistemas de procesamiento de documentos con capacidades de aprendizaje automatico aplicado",
      ],
    },
  },
  {
    period: "Jun 2019 – Dec 2019",
    title: { en: "Business Process Solutions Analyst (RPA)", es: "Analista de Soluciones de Procesos de Negocio (RPA)" },
    company: "Deloitte",
    highlights: {
      en: [
        "Generated $65K+ revenue within first month through automation solution sales",
        "Developed demo contributing to nationwide adoption",
        "Supported Fortune 500 client engagements",
      ],
      es: [
        "Genere mas de $65K en ingresos en el primer mes a traves de ventas de soluciones de automatizacion",
        "Desarrolle demo que contribuyo a la adopcion a nivel nacional",
        "Apoye compromisos con clientes Fortune 500",
      ],
    },
  },
  {
    period: "Jan 2020 – May 2020",
    title: { en: "Head Robotics Department", es: "Jefe del Departamento de Robotica" },
    company: "Western Colorado University",
    highlights: {
      en: [
        "Led a team of 5 engineers to design and deliver a robotics system",
        "Managed project planning, timelines, and milestones",
        "Oversaw system architecture, integration, and testing",
      ],
      es: [
        "Lidere un equipo de 5 ingenieros para diseñar y entregar un sistema de robotica",
        "Gestione planificacion de proyectos, cronogramas e hitos",
        "Supervise arquitectura del sistema, integracion y pruebas",
      ],
    },
  },
  {
    period: "Oct 2018 – May 2019",
    title: { en: "Robotics Software Developer", es: "Desarrollador de Software de Robotica" },
    company: "Western Colorado University",
    highlights: {
      en: [
        "Developed and tested software for robotic systems",
        "Collaborated on embedded system integration and optimization",
      ],
      es: [
        "Desarrolle y probe software para sistemas roboticos",
        "Colabore en integracion y optimizacion de sistemas embebidos",
      ],
    },
  },
  {
    period: "May 2018 – Sep 2018",
    title: { en: "Full Stack Developer, IoT & DBA", es: "Desarrollador Full Stack, IoT y DBA" },
    company: "Water Check EC",
    highlights: {
      en: [
        "Built end-to-end IoT systems for real-time data collection",
        "Developed full-stack applications integrating hardware and software",
        "Improved UX by 52% through system optimization",
      ],
      es: [
        "Construi sistemas IoT de principio a fin para recoleccion de datos en tiempo real",
        "Desarrolle aplicaciones full-stack integrando hardware y software",
        "Mejore la UX en un 52% a traves de optimizacion del sistema",
      ],
    },
  },
  {
    period: "Oct 2017 – Feb 2018",
    title: { en: "Full Stack Developer & DBA", es: "Desarrollador Full Stack y DBA" },
    company: "Beldolceamore EC",
    highlights: {
      en: [
        "Increased conversion rates by 6% through UX improvements",
        "Built database systems supporting transactions and reporting",
      ],
      es: [
        "Aumente las tasas de conversion en un 6% a traves de mejoras de UX",
        "Construi sistemas de base de datos que soportan transacciones y reportes",
      ],
    },
  },
]

const aiCapabilities = {
  en: [
    { icon: Brain, title: "LLMs & Prompt Engineering", description: "Designing and optimizing prompts for large language models to deliver precise, context-aware outputs" },
    { icon: Cpu, title: "AI Agents & Integration", description: "Building autonomous AI agents and seamlessly integrating AI capabilities into existing systems" },
    { icon: Workflow, title: "Intelligent Automation", description: "Combining RPA with AI to create smart, adaptive automation solutions" },
    { icon: Cloud, title: "Cloud AI Solutions", description: "Deploying scalable AI solutions on cloud platforms with data pipelines and ML operations" },
  ],
  es: [
    { icon: Brain, title: "LLMs e Ingenieria de Prompts", description: "Diseñando y optimizando prompts para modelos de lenguaje grandes para entregar salidas precisas y conscientes del contexto" },
    { icon: Cpu, title: "Agentes de IA e Integracion", description: "Construyendo agentes de IA autonomos e integrando capacidades de IA en sistemas existentes" },
    { icon: Workflow, title: "Automatizacion Inteligente", description: "Combinando RPA con IA para crear soluciones de automatizacion inteligentes y adaptativas" },
    { icon: Cloud, title: "Soluciones de IA en la Nube", description: "Desplegando soluciones de IA escalables en plataformas cloud con pipelines de datos y operaciones de ML" },
  ],
}

const certifications = [
  "UiPath Certified Developer",
  "Blue Prism Certified Developer",
  "Certified Web Professional (IWA)",
  "COSGC Award",
]

export default function AboutPage() {
  const { language, t } = useLanguage()
  const currentAiCapabilities = aiCapabilities[language]

  return (
    <div className="min-h-screen relative">
      <VideoBackground videoId="9HaU8NjH7bI" opacity={0.85} />
      <Navigation />
      <main className="relative z-10 pt-24 pb-16">
        {/* Header Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              {t.about.pageLabel}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              {t.about.title}
            </h1>
            <p className="text-xl text-primary/90 font-medium mb-6">
              {t.about.subtitle}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {t.about.description1}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {t.about.description2}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.about.description3}
            </p>
          </div>
        </section>

        {/* AI Capabilities Section */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-8">
            {t.about.aiExpertiseTitle}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentAiCapabilities.map((capability) => (
              <div key={capability.title} className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                <div className="p-2 bg-primary/10 rounded-lg w-fit mb-4">
                  <capability.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{capability.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{capability.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Info Cards */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <GraduationCap className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{t.about.education}</h3>
              </div>
              <p className="text-foreground font-medium">BS Computer Science</p>
              <p className="text-sm text-muted-foreground">{language === "es" ? "Enfoque en Ciberseguridad" : "Cybersecurity Focus"}</p>
              <p className="text-sm text-muted-foreground">Western Colorado University</p>
              <p className="text-sm text-primary mt-2">GPA: 3.7</p>
            </div>

            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Award className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{t.about.certifications}</h3>
              </div>
              <ul className="space-y-1">
                {certifications.map((cert) => (
                  <li key={cert} className="text-sm text-muted-foreground">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Languages className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{t.about.languages}</h3>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-foreground">{language === "es" ? "Ingles, Español" : "English, Spanish"}</p>
                  <p className="text-xs text-primary">{t.about.fluent}</p>
                </div>
                <div>
                  <p className="text-sm text-foreground">{language === "es" ? "Frances, Arabe" : "French, Arabic"}</p>
                  <p className="text-xs text-muted-foreground">{t.about.basic}</p>
                </div>
              </div>
            </div>

            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Briefcase className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{t.about.awards}</h3>
              </div>
              <ul className="space-y-1">
                <li className="text-sm text-muted-foreground">{language === "es" ? "Lista del Decano (2019, 2020)" : "Dean's List (2019, 2020)"}</li>
                <li className="text-sm text-muted-foreground">COSGC Award</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-12">
            {t.about.professionalExperience}
          </h2>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-primary/30">
                <div className="absolute left-0 top-0 w-3 h-3 -translate-x-[7px] bg-primary rounded-full" />
                <div className="space-y-3 bg-card/60 backdrop-blur-sm rounded-xl p-6 border border-border/50">
                  <span className="text-sm text-primary font-medium">{exp.period}</span>
                  <h3 className="text-xl font-semibold text-foreground">{exp.title[language]}</h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                  <ul className="space-y-2 pt-2">
                    {exp.highlights[language].map((highlight, i) => (
                      <li
                        key={i}
                        className="text-muted-foreground text-sm leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-primary mt-1.5">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
