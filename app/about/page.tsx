"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { GraduationCap, Award, Languages, Briefcase, Brain, Cpu, Cloud, Workflow } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const experiences = [
  {
    period: "Jul 2022 – Present",
    title: { en: "Founder & CEO | Principal Consultant & Project Manager", es: "Fundador y CEO | Consultor Principal y Gerente de Proyectos" },
    company: "Spark Byte Solutions",
    highlights: {
      en: [
        "Founded and led a consulting firm delivering automation, orchestration, and AI-enabled business solutions across operations, finance, and identity systems",
        "Generated six-figure annual cost savings by redesigning workflows and implementing end-to-end automation and data integration solutions",
        "Designed and deployed workflow orchestration systems and data pipelines integrating APIs, automation platforms, and business logic",
        "Led full lifecycle delivery (requirements → modeling → orchestration → deployment), ensuring measurable ROI and adoption",
        "Acted as a strategic partner translating operational use cases into scalable, production-ready systems",
      ],
      es: [
        "Funde y lidere una firma de consultoria que entrega soluciones empresariales de automatizacion, orquestacion e IA en operaciones, finanzas y sistemas de identidad",
        "Genere ahorros anuales de seis cifras rediseñando flujos de trabajo e implementando soluciones de automatizacion e integracion de datos de principio a fin",
        "Diseñe y desplegue sistemas de orquestacion de flujos y pipelines de datos integrando APIs, plataformas de automatizacion y logica de negocio",
        "Lidere la entrega del ciclo de vida completo (requisitos → modelado → orquestacion → despliegue), asegurando ROI medible y adopcion",
        "Actue como socio estrategico traduciendo casos de uso operativos en sistemas escalables y listos para produccion",
      ],
    },
  },
  {
    period: "Jun 2020 – Mar 2026",
    title: { en: "Senior Automation Software Engineer | Technical Project Manager", es: "Ingeniero Senior de Automatizacion | Gerente Tecnico de Proyectos" },
    company: "Solairus Aviation",
    highlights: {
      en: [
        "Served as primary technical owner designing and deploying automation and integration systems across operations, finance, and compliance",
        "Built orchestrated workflows and data pipelines connecting enterprise systems, automation platforms, and APIs",
        "Designed data validation and transformation layers to ensure accuracy, governance, and reliability of operational data",
        "Automated reporting, risk analysis, and business workflows, improving efficiency, scalability, and decision-making",
        "Translated complex business processes into scalable automation systems with strong governance and performance",
      ],
      es: [
        "Servi como propietario tecnico principal diseñando y desplegando sistemas de automatizacion e integracion en operaciones, finanzas y cumplimiento",
        "Construi flujos de trabajo orquestados y pipelines de datos conectando sistemas empresariales, plataformas de automatizacion y APIs",
        "Diseñe capas de validacion y transformacion de datos para asegurar precision, gobernanza y confiabilidad de datos operativos",
        "Automatice reportes, analisis de riesgos y flujos de negocio, mejorando eficiencia, escalabilidad y toma de decisiones",
        "Traduje procesos de negocio complejos en sistemas de automatizacion escalables con fuerte gobernanza y rendimiento",
      ],
    },
  },
  {
    period: "Jun 2019 – Dec 2019",
    title: { en: "Business Process Solutions Analyst", es: "Analista de Soluciones de Procesos de Negocio" },
    company: "Deloitte",
    highlights: {
      en: [
        "Generated $65K+ revenue within first month by designing and presenting automation-driven solutions",
        "Built production-ready automation demo contributing to nationwide adoption across enterprise clients",
        "Supported Fortune 500 engagements, delivering solutions in complex, cross-functional environments",
      ],
      es: [
        "Genere mas de $65K en ingresos en el primer mes diseñando y presentando soluciones de automatizacion",
        "Construi demo de automatizacion listo para produccion que contribuyo a la adopcion nacional en clientes empresariales",
        "Apoye compromisos con Fortune 500, entregando soluciones en entornos complejos y multifuncionales",
      ],
    },
  },
  {
    period: "Oct 2018 – May 2020",
    title: { en: "VP Robotics Department | Robotics Software Developer", es: "VP Departamento de Robotica | Desarrollador de Software de Robotica" },
    company: "Western Colorado University",
    highlights: {
      en: [
        "Led a team of 5 engineers to design and deliver a robotics system from concept through deployment",
        "Developed and tested software for robotic and embedded systems",
        "Managed project planning, timelines, milestones, architecture, integration, and testing",
        "Collaborated on system integration and performance optimization",
      ],
      es: [
        "Lidere un equipo de 5 ingenieros para diseñar y entregar un sistema robotico desde el concepto hasta el despliegue",
        "Desarrolle y probe software para sistemas roboticos y embebidos",
        "Gestione planificacion de proyectos, cronogramas, hitos, arquitectura, integracion y pruebas",
        "Colabore en integracion de sistemas y optimizacion de rendimiento",
      ],
    },
  },
  {
    period: "May 2018 – Sep 2018",
    title: { en: "Full Stack Developer, IoT & DBA", es: "Desarrollador Full Stack, IoT y DBA" },
    company: "Water Check EC",
    highlights: {
      en: [
        "Built end-to-end IoT systems for real-time data collection and processing",
        "Developed full-stack applications integrating hardware, software, and databases",
        "Improved user experience by 52% through system optimization",
      ],
      es: [
        "Construi sistemas IoT de principio a fin para recoleccion y procesamiento de datos en tiempo real",
        "Desarrolle aplicaciones full-stack integrando hardware, software y bases de datos",
        "Mejore la experiencia de usuario en un 52% a traves de optimizacion del sistema",
      ],
    },
  },
  {
    period: "Oct 2017 – Feb 2018",
    title: { en: "Full Stack Developer & DBA", es: "Desarrollador Full Stack y DBA" },
    company: "Beldolceamore EC",
    highlights: {
      en: [
        "Increased conversion rates by 6% through UX and system improvements",
        "Built database-backed systems supporting business operations",
      ],
      es: [
        "Aumente las tasas de conversion en un 6% a traves de mejoras de UX y sistema",
        "Construi sistemas respaldados por bases de datos que soportan operaciones empresariales",
      ],
    },
  },
]

const aiCapabilities = {
  en: [
    { icon: Brain, title: "LLMs & Prompt Engineering", description: "Designing and optimizing prompts for large language models to deliver precise, context-aware outputs" },
    { icon: Cpu, title: "AI Agents & Integration", description: "Building autonomous AI agents and seamlessly integrating AI capabilities into existing systems" },
    { icon: Workflow, title: "Intelligent Automation", description: "Combining workflow automation with AI to create smart, adaptive automation solutions" },
    { icon: Cloud, title: "Cloud AI Solutions", description: "Deploying scalable AI solutions on cloud platforms with data pipelines and ML operations" },
  ],
  es: [
    { icon: Brain, title: "LLMs e Ingenieria de Prompts", description: "Diseñando y optimizando prompts para modelos de lenguaje grandes para entregar salidas precisas y conscientes del contexto" },
    { icon: Cpu, title: "Agentes de IA e Integracion", description: "Construyendo agentes de IA autonomos e integrando capacidades de IA en sistemas existentes" },
    { icon: Workflow, title: "Automatizacion Inteligente", description: "Combinando automatizacion de flujos con IA para crear soluciones de automatizacion inteligentes y adaptativas" },
    { icon: Cloud, title: "Soluciones de IA en la Nube", description: "Desplegando soluciones de IA escalables en plataformas cloud con pipelines de datos y operaciones de ML" },
  ],
}

const skills = {
  en: {
    projectManagement: ["Project Planning", "Stakeholder Management", "Scope & Timeline Management", "Risk Management", "Agile/Scrum"],
    technical: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Go", "C#", "React", "Next.js", "Node.js", "FastAPI", "Django"],
    automation: ["Workflow Automation", "API Integration", "Data Pipelines", "CI/CD", "Docker", "Kubernetes", "Terraform"],
    tools: ["AWS", "Azure", "PostgreSQL", "MongoDB", "Redis", "Git", "GitHub Actions", "OpenAI APIs", "LangChain"],
  },
  es: {
    projectManagement: ["Planificacion de Proyectos", "Gestion de Stakeholders", "Gestion de Alcance y Cronograma", "Gestion de Riesgos", "Agile/Scrum"],
    technical: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Go", "C#", "React", "Next.js", "Node.js", "FastAPI", "Django"],
    automation: ["Automatizacion de Flujos", "Integracion API", "Pipelines de Datos", "CI/CD", "Docker", "Kubernetes", "Terraform"],
    tools: ["AWS", "Azure", "PostgreSQL", "MongoDB", "Redis", "Git", "GitHub Actions", "OpenAI APIs", "LangChain"],
  },
}

const certifications = {
  en: [
    "UiPath Certified Developer",
    "Blue Prism Certified Developer",
    "Certified Web Professional (IWA)",
  ],
  es: [
    "Desarrollador Certificado UiPath",
    "Desarrollador Certificado Blue Prism",
    "Profesional Web Certificado (IWA)",
  ],
}

const awards = {
  en: ["Dean's List (2019, 2020)", "COSGC Award"],
  es: ["Lista del Decano (2019, 2020)", "Premio COSGC"],
}

export default function AboutPage() {
  const { language, t } = useLanguage()
  const currentAiCapabilities = aiCapabilities[language]
  const currentSkills = skills[language]
  const currentCertifications = certifications[language]
  const currentAwards = awards[language]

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

        {/* Skills Section */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-8">
            {language === "es" ? "Habilidades" : "Skills"}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">{language === "es" ? "Gestion de Proyectos" : "Project Management"}</h3>
              <div className="flex flex-wrap gap-2">
                {currentSkills.projectManagement.map((skill) => (
                  <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">{language === "es" ? "Tecnico" : "Technical"}</h3>
              <div className="flex flex-wrap gap-2">
                {currentSkills.technical.map((skill) => (
                  <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">{language === "es" ? "Automatizacion y Sistemas" : "Automation & Systems"}</h3>
              <div className="flex flex-wrap gap-2">
                {currentSkills.automation.map((skill) => (
                  <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">{language === "es" ? "Herramientas" : "Tools"}</h3>
              <div className="flex flex-wrap gap-2">
                {currentSkills.tools.map((skill) => (
                  <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">{skill}</span>
                ))}
              </div>
            </div>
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
                {currentCertifications.map((cert) => (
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
                {currentAwards.map((award) => (
                  <li key={award} className="text-sm text-muted-foreground">{award}</li>
                ))}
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
