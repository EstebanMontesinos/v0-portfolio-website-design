"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { ArrowLeft, Calendar, Clock, CheckCircle, TrendingUp, Lightbulb, Target, Wrench } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { useParams } from "next/navigation"

const caseStudiesData = {
  en: {
    "automated-payroll-processing": {
      title: "How I Automated Payroll Processing and Saved a Client $80K Annually",
      category: "Workflow Automation",
      readTime: "8 min read",
      date: "2024",
      metrics: [
        { label: "Annual Savings", value: "$80K+" },
        { label: "Hours Saved Weekly", value: "40+" },
        { label: "Error Reduction", value: "99%" },
        { label: "Processing Time", value: "-75%" },
      ],
      tags: ["Python", "API Integration", "Data Pipelines", "SQL"],
      overview: "When I joined Solairus Aviation, payroll processing was a manual nightmare. HR staff spent over 40 hours each week gathering data from multiple systems, cross-referencing spreadsheets, and manually entering information into the payroll system. Errors were common, and the process was a major bottleneck.",
      challenge: {
        title: "The Challenge",
        points: [
          "Data scattered across 5+ different systems with no integration",
          "Manual data entry leading to frequent errors and corrections",
          "40+ hours of staff time consumed weekly on repetitive tasks",
          "Delayed payroll processing affecting employee satisfaction",
          "No audit trail or visibility into the process",
        ],
      },
      solution: {
        title: "The Solution",
        description: "I designed and built an end-to-end automation system that connected all data sources and eliminated manual intervention:",
        points: [
          "Built Python-based ETL pipelines to extract data from HR systems, time tracking, and benefits platforms",
          "Created automated data validation with intelligent error detection and flagging",
          "Implemented API integrations with the payroll provider for seamless data transfer",
          "Developed a dashboard for real-time monitoring and exception handling",
          "Added comprehensive logging and audit trails for compliance",
        ],
      },
      results: {
        title: "The Results",
        description: "The automation transformed the payroll operation:",
        points: [
          "Reduced processing time from 40+ hours to under 10 hours per week",
          "Achieved 99% error reduction with automated validation",
          "Saved $80K+ annually in labor costs and error corrections",
          "Enabled same-day payroll processing instead of 3-day turnaround",
          "Provided complete audit trail for compliance requirements",
        ],
      },
      techStack: ["Python", "PostgreSQL", "REST APIs", "Pandas", "Airflow", "Docker"],
      keyLearnings: [
        "Start with understanding the business process deeply before writing code",
        "Build in comprehensive error handling - payroll errors are costly",
        "Design for auditability from day one",
        "Involve end users early to ensure adoption",
      ],
    },
    "security-alerting-optimization": {
      title: "Reducing False Positives in Security Alerting by 85%",
      category: "AI Integration",
      readTime: "6 min read",
      date: "2024",
      metrics: [
        { label: "False Positives Reduced", value: "85%" },
        { label: "Response Time", value: "-60%" },
        { label: "Team Efficiency", value: "+40%" },
        { label: "Threats Detected", value: "+25%" },
      ],
      tags: ["Automation", "Security", "Data Analysis", "Python"],
      overview: "Security teams often face alert fatigue - too many alerts, most of which are false positives. At Solairus, the IT security team was drowning in alerts, spending most of their time investigating incidents that turned out to be benign. This led to burnout and, more critically, real threats getting lost in the noise.",
      challenge: {
        title: "The Challenge",
        points: [
          "Over 500 security alerts per day, 90%+ were false positives",
          "Analysts spending 6+ hours daily investigating non-threats",
          "Alert fatigue leading to missed real security incidents",
          "No correlation between different security data sources",
          "High analyst turnover due to repetitive, frustrating work",
        ],
      },
      solution: {
        title: "The Solution",
        description: "I designed an intelligent alert correlation system that dramatically reduced noise while improving threat detection:",
        points: [
          "Built a data correlation engine that cross-referenced alerts with asset inventory, user behavior, and network context",
          "Implemented rule-based scoring to prioritize alerts based on risk and confidence",
          "Created automated enrichment that added context to each alert before analyst review",
          "Developed auto-remediation workflows for common false positive patterns",
          "Built a feedback loop where analyst decisions improved future scoring",
        ],
      },
      results: {
        title: "The Results",
        description: "The system transformed security operations:",
        points: [
          "Reduced false positives by 85%, from 90%+ to under 15%",
          "Cut average investigation time by 60%",
          "Improved true threat detection by 25% through better prioritization",
          "Increased team efficiency by 40%, allowing focus on strategic security work",
          "Reduced analyst burnout and improved retention",
        ],
      },
      techStack: ["Python", "Elasticsearch", "REST APIs", "PostgreSQL", "Grafana"],
      keyLearnings: [
        "Context is everything in security - isolated alerts are nearly useless",
        "Build feedback loops to continuously improve accuracy",
        "Automate the boring stuff so humans can focus on judgment calls",
        "Measure not just quantity but quality of analyst work",
      ],
    },
    "flight-operations-automation": {
      title: "Revolutionizing Flight Operations: From Manual to Automated",
      category: "Enterprise Automation",
      readTime: "10 min read",
      date: "2023",
      metrics: [
        { label: "Processes Automated", value: "50+" },
        { label: "Time Savings", value: "500hrs/mo" },
        { label: "ROI", value: "400%" },
        { label: "Departments Impacted", value: "8" },
      ],
      tags: ["System Architecture", "API Integration", "Compliance", "Python"],
      overview: "Solairus Aviation manages a fleet of private aircraft with complex operations spanning flight scheduling, crew management, maintenance tracking, and regulatory compliance. When I arrived, most processes were manual, error-prone, and siloed across departments. My mission was to build an automation framework that would touch every aspect of operations.",
      challenge: {
        title: "The Challenge",
        points: [
          "50+ manual processes across 8 departments with no integration",
          "Critical compliance data scattered across spreadsheets and emails",
          "No real-time visibility into operational status",
          "Significant risk of regulatory violations due to manual tracking",
          "Staff overwhelmed with data entry instead of high-value work",
        ],
      },
      solution: {
        title: "The Solution",
        description: "I architected and implemented a comprehensive automation platform over 2+ years:",
        points: [
          "Built a central integration hub connecting flight scheduling, HR, finance, and maintenance systems",
          "Created automated compliance monitoring and reporting for FAA requirements",
          "Developed real-time dashboards for operations, finance, and executive leadership",
          "Implemented automated invoice processing and vendor management workflows",
          "Built crew scheduling automation with qualification and duty-time validation",
        ],
      },
      results: {
        title: "The Results",
        description: "The transformation was company-wide:",
        points: [
          "Automated 50+ manual processes across all major departments",
          "Saved 500+ hours per month in staff time",
          "Achieved 400% ROI within the first year",
          "Eliminated compliance violations through automated monitoring",
          "Enabled real-time decision making with live operational dashboards",
        ],
      },
      techStack: ["Python", "SQL Server", "REST APIs", "Power BI", "Azure", "Airflow"],
      keyLearnings: [
        "Start with quick wins to build organizational buy-in",
        "Document everything - enterprise systems need maintainability",
        "Build with compliance in mind from the start",
        "Create champions in each department for successful adoption",
      ],
    },
    "llm-integration-customer-support": {
      title: "LLM Integration: Automating 70% of Customer Support Queries",
      category: "AI & LLM",
      readTime: "7 min read",
      date: "2024",
      metrics: [
        { label: "Queries Automated", value: "70%" },
        { label: "Response Time", value: "<30s" },
        { label: "Satisfaction Score", value: "4.8/5" },
        { label: "Cost Reduction", value: "60%" },
      ],
      tags: ["LLM", "RAG", "OpenAI", "LangChain", "Python"],
      overview: "A growing SaaS company was struggling to scale their customer support. Response times were increasing, costs were ballooning, and customer satisfaction was declining. They needed an AI-powered solution that could handle routine queries while maintaining quality and knowing when to escalate to humans.",
      challenge: {
        title: "The Challenge",
        points: [
          "Average response time of 4+ hours for support tickets",
          "70% of queries were repetitive questions answerable from documentation",
          "Support costs growing faster than revenue",
          "Inconsistent answer quality depending on which agent responded",
          "No 24/7 coverage, leading to poor experience for global customers",
        ],
      },
      solution: {
        title: "The Solution",
        description: "I designed and built an AI-powered support system using modern LLM techniques:",
        points: [
          "Implemented RAG (Retrieval Augmented Generation) using company documentation, FAQs, and past ticket resolutions",
          "Built intelligent query classification to route complex issues to humans",
          "Created a confidence scoring system - low confidence queries escalate automatically",
          "Developed a feedback loop where agent corrections improve the model",
          "Integrated with existing helpdesk software for seamless workflow",
        ],
      },
      results: {
        title: "The Results",
        description: "The AI system exceeded expectations:",
        points: [
          "Automated 70% of incoming queries with accurate, helpful responses",
          "Reduced average response time from 4+ hours to under 30 seconds",
          "Achieved 4.8/5 customer satisfaction rating on AI responses",
          "Cut support costs by 60% while improving coverage to 24/7",
          "Freed human agents to focus on complex, high-value interactions",
        ],
      },
      techStack: ["Python", "LangChain", "OpenAI GPT-4", "Pinecone", "FastAPI", "PostgreSQL"],
      keyLearnings: [
        "RAG is essential - LLMs alone hallucinate too much for support",
        "Build clear escalation paths - AI should know its limits",
        "Measure not just automation rate but answer quality",
        "Continuous improvement through human feedback is critical",
      ],
    },
  },
  es: {
    "automated-payroll-processing": {
      title: "Como Automatice el Procesamiento de Nomina y Ahorre $80K Anuales",
      category: "Automatizacion de Flujos",
      readTime: "8 min lectura",
      date: "2024",
      metrics: [
        { label: "Ahorro Anual", value: "$80K+" },
        { label: "Horas Ahorradas/Semana", value: "40+" },
        { label: "Reduccion de Errores", value: "99%" },
        { label: "Tiempo de Proceso", value: "-75%" },
      ],
      tags: ["Python", "Integracion API", "Pipelines de Datos", "SQL"],
      overview: "Cuando me uni a Solairus Aviation, el procesamiento de nomina era una pesadilla manual. El personal de RH pasaba mas de 40 horas cada semana recopilando datos de multiples sistemas, cruzando hojas de calculo e ingresando informacion manualmente en el sistema de nomina. Los errores eran comunes y el proceso era un gran cuello de botella.",
      challenge: {
        title: "El Desafio",
        points: [
          "Datos dispersos en mas de 5 sistemas diferentes sin integracion",
          "Entrada manual de datos llevando a errores frecuentes y correcciones",
          "Mas de 40 horas de tiempo del personal consumidas semanalmente en tareas repetitivas",
          "Procesamiento de nomina retrasado afectando la satisfaccion de empleados",
          "Sin rastro de auditoria o visibilidad del proceso",
        ],
      },
      solution: {
        title: "La Solucion",
        description: "Diseñe y construi un sistema de automatizacion de extremo a extremo que conecto todas las fuentes de datos y elimino la intervencion manual:",
        points: [
          "Construi pipelines ETL basados en Python para extraer datos de sistemas de RH, seguimiento de tiempo y plataformas de beneficios",
          "Cree validacion automatizada de datos con deteccion y marcado inteligente de errores",
          "Implemente integraciones API con el proveedor de nomina para transferencia de datos sin problemas",
          "Desarrolle un dashboard para monitoreo en tiempo real y manejo de excepciones",
          "Agregue registro completo y rastros de auditoria para cumplimiento",
        ],
      },
      results: {
        title: "Los Resultados",
        description: "La automatizacion transformo la operacion de nomina:",
        points: [
          "Redujo el tiempo de procesamiento de mas de 40 horas a menos de 10 horas por semana",
          "Logro 99% de reduccion de errores con validacion automatizada",
          "Ahorro mas de $80K anualmente en costos de mano de obra y correcciones de errores",
          "Habilito procesamiento de nomina el mismo dia en lugar de 3 dias",
          "Proporciono rastro de auditoria completo para requisitos de cumplimiento",
        ],
      },
      techStack: ["Python", "PostgreSQL", "REST APIs", "Pandas", "Airflow", "Docker"],
      keyLearnings: [
        "Comienza entendiendo el proceso de negocio profundamente antes de escribir codigo",
        "Incorpora manejo de errores completo - los errores de nomina son costosos",
        "Diseña para auditabilidad desde el dia uno",
        "Involucra a los usuarios finales temprano para asegurar adopcion",
      ],
    },
    "security-alerting-optimization": {
      title: "Reduciendo Falsos Positivos en Alertas de Seguridad en un 85%",
      category: "Integracion de IA",
      readTime: "6 min lectura",
      date: "2024",
      metrics: [
        { label: "Falsos Positivos Reducidos", value: "85%" },
        { label: "Tiempo de Respuesta", value: "-60%" },
        { label: "Eficiencia del Equipo", value: "+40%" },
        { label: "Amenazas Detectadas", value: "+25%" },
      ],
      tags: ["Automatizacion", "Seguridad", "Analisis de Datos", "Python"],
      overview: "Los equipos de seguridad a menudo enfrentan fatiga por alertas - demasiadas alertas, la mayoria de las cuales son falsos positivos. En Solairus, el equipo de seguridad de TI estaba ahogandose en alertas, pasando la mayor parte de su tiempo investigando incidentes que resultaban ser benignos. Esto llevaba a agotamiento y, mas criticamente, amenazas reales perdiendose en el ruido.",
      challenge: {
        title: "El Desafio",
        points: [
          "Mas de 500 alertas de seguridad por dia, 90%+ eran falsos positivos",
          "Analistas pasando 6+ horas diarias investigando no-amenazas",
          "Fatiga por alertas llevando a incidentes de seguridad reales perdidos",
          "Sin correlacion entre diferentes fuentes de datos de seguridad",
          "Alta rotacion de analistas debido a trabajo repetitivo y frustrante",
        ],
      },
      solution: {
        title: "La Solucion",
        description: "Diseñe un sistema inteligente de correlacion de alertas que redujo dramaticamente el ruido mientras mejoraba la deteccion de amenazas:",
        points: [
          "Construi un motor de correlacion de datos que cruzaba alertas con inventario de activos, comportamiento de usuarios y contexto de red",
          "Implemente puntuacion basada en reglas para priorizar alertas segun riesgo y confianza",
          "Cree enriquecimiento automatizado que agregaba contexto a cada alerta antes de la revision del analista",
          "Desarrolle flujos de auto-remediacion para patrones comunes de falsos positivos",
          "Construi un ciclo de retroalimentacion donde las decisiones de analistas mejoraban la puntuacion futura",
        ],
      },
      results: {
        title: "Los Resultados",
        description: "El sistema transformo las operaciones de seguridad:",
        points: [
          "Redujo falsos positivos en 85%, de 90%+ a menos del 15%",
          "Redujo el tiempo promedio de investigacion en 60%",
          "Mejoro la deteccion de amenazas reales en 25% a traves de mejor priorizacion",
          "Aumento la eficiencia del equipo en 40%, permitiendo enfoque en trabajo estrategico de seguridad",
          "Redujo el agotamiento de analistas y mejoro la retencion",
        ],
      },
      techStack: ["Python", "Elasticsearch", "REST APIs", "PostgreSQL", "Grafana"],
      keyLearnings: [
        "El contexto es todo en seguridad - alertas aisladas son casi inutiles",
        "Construye ciclos de retroalimentacion para mejorar continuamente la precision",
        "Automatiza lo aburrido para que los humanos puedan enfocarse en juicios",
        "Mide no solo cantidad sino calidad del trabajo del analista",
      ],
    },
    "flight-operations-automation": {
      title: "Revolucionando Operaciones de Vuelo: De Manual a Automatizado",
      category: "Automatizacion Empresarial",
      readTime: "10 min lectura",
      date: "2023",
      metrics: [
        { label: "Procesos Automatizados", value: "50+" },
        { label: "Ahorro de Tiempo", value: "500hrs/mes" },
        { label: "ROI", value: "400%" },
        { label: "Departamentos Impactados", value: "8" },
      ],
      tags: ["Arquitectura de Sistemas", "Integracion API", "Cumplimiento", "Python"],
      overview: "Solairus Aviation gestiona una flota de aviones privados con operaciones complejas que abarcan programacion de vuelos, gestion de tripulacion, seguimiento de mantenimiento y cumplimiento regulatorio. Cuando llegue, la mayoria de los procesos eran manuales, propensos a errores y aislados entre departamentos. Mi mision era construir un marco de automatizacion que tocaria cada aspecto de las operaciones.",
      challenge: {
        title: "El Desafio",
        points: [
          "Mas de 50 procesos manuales en 8 departamentos sin integracion",
          "Datos criticos de cumplimiento dispersos en hojas de calculo y correos",
          "Sin visibilidad en tiempo real del estado operacional",
          "Riesgo significativo de violaciones regulatorias debido a seguimiento manual",
          "Personal abrumado con entrada de datos en lugar de trabajo de alto valor",
        ],
      },
      solution: {
        title: "La Solucion",
        description: "Arquitecte e implemente una plataforma de automatizacion integral durante mas de 2 años:",
        points: [
          "Construi un hub de integracion central conectando sistemas de programacion de vuelos, RH, finanzas y mantenimiento",
          "Cree monitoreo y reportes automatizados de cumplimiento para requisitos de la FAA",
          "Desarrolle dashboards en tiempo real para operaciones, finanzas y liderazgo ejecutivo",
          "Implemente procesamiento automatizado de facturas y flujos de gestion de proveedores",
          "Construi automatizacion de programacion de tripulacion con validacion de calificaciones y tiempo de servicio",
        ],
      },
      results: {
        title: "Los Resultados",
        description: "La transformacion fue a nivel de toda la empresa:",
        points: [
          "Automatizo mas de 50 procesos manuales en todos los departamentos principales",
          "Ahorro mas de 500 horas por mes en tiempo del personal",
          "Logro 400% de ROI dentro del primer año",
          "Elimino violaciones de cumplimiento a traves de monitoreo automatizado",
          "Habilito toma de decisiones en tiempo real con dashboards operacionales en vivo",
        ],
      },
      techStack: ["Python", "SQL Server", "REST APIs", "Power BI", "Azure", "Airflow"],
      keyLearnings: [
        "Comienza con victorias rapidas para construir apoyo organizacional",
        "Documenta todo - los sistemas empresariales necesitan mantenibilidad",
        "Construye con cumplimiento en mente desde el inicio",
        "Crea campeones en cada departamento para adopcion exitosa",
      ],
    },
    "llm-integration-customer-support": {
      title: "Integracion LLM: Automatizando 70% de Consultas de Soporte",
      category: "IA y LLM",
      readTime: "7 min lectura",
      date: "2024",
      metrics: [
        { label: "Consultas Automatizadas", value: "70%" },
        { label: "Tiempo de Respuesta", value: "<30s" },
        { label: "Satisfaccion", value: "4.8/5" },
        { label: "Reduccion de Costos", value: "60%" },
      ],
      tags: ["LLM", "RAG", "OpenAI", "LangChain", "Python"],
      overview: "Una empresa SaaS en crecimiento estaba luchando para escalar su soporte al cliente. Los tiempos de respuesta aumentaban, los costos se disparaban y la satisfaccion del cliente disminuia. Necesitaban una solucion impulsada por IA que pudiera manejar consultas rutinarias manteniendo la calidad y sabiendo cuando escalar a humanos.",
      challenge: {
        title: "El Desafio",
        points: [
          "Tiempo de respuesta promedio de mas de 4 horas para tickets de soporte",
          "70% de consultas eran preguntas repetitivas respondibles desde documentacion",
          "Costos de soporte creciendo mas rapido que los ingresos",
          "Calidad inconsistente de respuestas dependiendo del agente",
          "Sin cobertura 24/7, llevando a mala experiencia para clientes globales",
        ],
      },
      solution: {
        title: "La Solucion",
        description: "Diseñe y construi un sistema de soporte impulsado por IA usando tecnicas modernas de LLM:",
        points: [
          "Implemente RAG (Generacion Aumentada por Recuperacion) usando documentacion de la empresa, FAQs y resoluciones de tickets pasados",
          "Construi clasificacion inteligente de consultas para enrutar problemas complejos a humanos",
          "Cree un sistema de puntuacion de confianza - consultas de baja confianza escalan automaticamente",
          "Desarrolle un ciclo de retroalimentacion donde las correcciones de agentes mejoran el modelo",
          "Integre con software de helpdesk existente para flujo de trabajo sin problemas",
        ],
      },
      results: {
        title: "Los Resultados",
        description: "El sistema de IA supero las expectativas:",
        points: [
          "Automatizo 70% de consultas entrantes con respuestas precisas y utiles",
          "Redujo tiempo promedio de respuesta de mas de 4 horas a menos de 30 segundos",
          "Logro 4.8/5 de satisfaccion del cliente en respuestas de IA",
          "Redujo costos de soporte en 60% mientras mejoraba cobertura a 24/7",
          "Libero agentes humanos para enfocarse en interacciones complejas de alto valor",
        ],
      },
      techStack: ["Python", "LangChain", "OpenAI GPT-4", "Pinecone", "FastAPI", "PostgreSQL"],
      keyLearnings: [
        "RAG es esencial - LLMs solos alucinan demasiado para soporte",
        "Construye rutas claras de escalacion - la IA debe conocer sus limites",
        "Mide no solo tasa de automatizacion sino calidad de respuestas",
        "La mejora continua a traves de retroalimentacion humana es critica",
      ],
    },
  },
}

const pageLabels = {
  en: {
    back: "Back to Case Studies",
    overview: "Overview",
    techStack: "Tech Stack",
    keyLearnings: "Key Learnings",
    cta: "Want Similar Results?",
    ctaDesc: "Let's discuss how I can help transform your operations with automation and AI.",
    ctaButton: "Get in Touch",
    notFound: "Case study not found",
    notFoundDesc: "The case study you're looking for doesn't exist.",
    backHome: "Back to Case Studies",
  },
  es: {
    back: "Volver a Casos de Estudio",
    overview: "Vision General",
    techStack: "Stack Tecnologico",
    keyLearnings: "Aprendizajes Clave",
    cta: "Quieres Resultados Similares?",
    ctaDesc: "Hablemos sobre como puedo ayudar a transformar tus operaciones con automatizacion e IA.",
    ctaButton: "Contactame",
    notFound: "Caso de estudio no encontrado",
    notFoundDesc: "El caso de estudio que buscas no existe.",
    backHome: "Volver a Casos de Estudio",
  },
}

export default function CaseStudyPage() {
  const { language } = useLanguage()
  const params = useParams()
  const slug = params.slug as string
  const labels = pageLabels[language]
  const study = caseStudiesData[language][slug as keyof typeof caseStudiesData.en]

  if (!study) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <VideoBackground />
        <Navigation />
        <main className="relative z-10 pt-32 pb-24">
          <section className="mx-auto max-w-4xl px-6 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">{labels.notFound}</h1>
            <p className="text-muted-foreground mb-8">{labels.notFoundDesc}</p>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <ArrowLeft size={18} />
              {labels.backHome}
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <VideoBackground />
      <Navigation />

      <main className="relative z-10 pt-32 pb-24">
        {/* Header */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            {labels.back}
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
              {study.category}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar size={14} />
              {study.date}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock size={14} />
              {study.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6 text-balance">
            {study.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {study.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-sm">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Metrics */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {study.metrics.map((metric, i) => (
              <div key={i} className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-2">{metric.value}</div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Overview */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Target className="text-primary" size={24} />
              {labels.overview}
            </h2>
            <p className="text-muted-foreground leading-relaxed">{study.overview}</p>
          </div>
        </section>

        {/* Challenge */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <TrendingUp className="text-red-500" size={24} />
              {study.challenge.title}
            </h2>
            <ul className="space-y-3">
              {study.challenge.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-red-500 rounded-full mt-2 shrink-0" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Solution */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Wrench className="text-primary" size={24} />
              {study.solution.title}
            </h2>
            <p className="text-muted-foreground mb-6">{study.solution.description}</p>
            <ul className="space-y-3">
              {study.solution.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-primary mt-0.5 shrink-0" size={18} />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Results */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="text-green-500" size={24} />
              {study.results.title}
            </h2>
            <p className="text-muted-foreground mb-6">{study.results.description}</p>
            <ul className="space-y-3">
              {study.results.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 mt-0.5 shrink-0" size={18} />
                  <span className="text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-6">{labels.techStack}</h2>
            <div className="flex flex-wrap gap-3">
              {study.techStack.map((tech) => (
                <span key={tech} className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Key Learnings */}
        <section className="mx-auto max-w-4xl px-6 mb-12">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Lightbulb className="text-yellow-500" size={24} />
              {labels.keyLearnings}
            </h2>
            <ul className="space-y-4">
              {study.keyLearnings.map((learning, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-yellow-500/20 text-yellow-500 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground">{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-4xl px-6">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">{labels.cta}</h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">{labels.ctaDesc}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              {labels.ctaButton}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
