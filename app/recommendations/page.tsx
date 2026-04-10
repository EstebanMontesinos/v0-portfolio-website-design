"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { Quote, Star, Send, User, Building, Calendar } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const testimonials = {
  en: [
    {
      name: "John King",
      role: "President",
      company: "Solairus Aviation",
      content: "I had the good fortune of bringing Esteban into our organization when we were entering the world of automation. He brought both the technical skills required and the communication skills to work effectively with technical and non-technical stakeholders. The processes he designed and built touched virtually every aspect of our organization: flight operations, HR, logistics and accounting. In every case, he followed the project from user requirements through system design, implementation, testing and integration into the production environments revolutionizing all areas of our operation. His ability to adapt and use multiple tools makes him a versatile addition to any technical project. He is a great team member and solid contributor! It was a pleasure having him work for Solairus.",
      rating: 5,
      date: "2022",
    },
    {
      name: "Jeff Ritzinger",
      role: "Vice President of IT",
      company: "Solairus Aviation",
      content: "Esteban reported directly to me during his time at Solairus, and I can speak firsthand to the quality of his technical work. He was one of the strongest engineers on my team. His expertise in automation, system integration, and software development consistently produced solutions that were well architected, scalable, and built to last. He had a strong grasp of both the technical details and the broader business context behind the work, which made him unusually effective at delivering things that actually moved the needle. Esteban is self-directed, dependable, and genuinely skilled. I would not hesitate to hire him again. Any organization lucky enough to bring him on board will feel that impact very quickly.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Gordon Tran",
      role: "IT Security Analyst",
      company: "Solairus Aviation",
      content: "I'd highly recommend Esteban and would gladly work with him again. Esteban has great technical creativity, strong problem-solving skills, and above else is a team player. One project we worked on at Solairus, when I was a Security Analyst, was improving the accuracy of our security alerting. Esteban took the initiative to design an automated system that correlated relevant data sources, significantly reducing the number of false positives. His ability to understand the problem and develop a practical, scalable solution was critical to our team's success. Once again, I'd highly recommend Esteban and would welcome the opportunity to work with him again.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Ritesh Gulati",
      role: "IT Systems & Identity Engineer",
      company: "Solairus Aviation",
      content: "I had the pleasure of working alongside Esteban for several years, and his impact on the organization was impossible to miss. Esteban specializes in robotics, programming and automation, and the systems he built touched nearly every corner of the company - automating payroll and billing, processing vendor artifacts, and delivering outputs to Finance, HR, Operations, IT and beyond. These were critical infrastructure pieces that the organization depended on daily. What set him apart was his ability to own systems completely, from design through deployment and long-term maintenance. His contributions in team meetings were thorough and detailed, which was a direct reflection of how deeply he understood the systems he was responsible for. If you are looking for someone who can take full ownership of complex automation projects and keep them running reliably, I would absolutely recommend Esteban.",
      rating: 5,
      date: "2022",
    },
    {
      name: "Gustavo Verdezoto Guzman",
      role: "Senior Manager - Consulting, Process Automation, BPO, Tax Transformation",
      company: "Deloitte",
      content: "Esteban worked in the development of Robotics and Automation projects for various clients, adopting a proactive approach to his work while focusing on problem solving and delivering value-added to clients. With his high work commitment and invaluable contributions, Esteban was a key member of the team, providing knowledge, methodology and the gift of being able to manage people. I would unhesitatingly recommend Esteban to participate in technology and business projects.",
      rating: 5,
      date: "2019",
    },
    {
      name: "Jorge Brito",
      role: "Business Solutions Partner",
      company: "Deloitte",
      content: "I had the pleasure of hiring Esteban and working with him directly. During his time with us, Esteban played a key role in the development of automation projects for several high-value clients, including Fortune 500 companies. He consistently delivered impactful automation solutions within complex enterprise environments while collaborating effectively with multiple stakeholders. Esteban approaches his work with a proactive mindset, strong problem-solving skills, and a clear focus on delivering value to clients. Remarkably, within his first month, he generated over six figures in revenue for the company - an early indicator of his drive and capability. His commitment, work ethic, and contributions quickly made him an essential member of the team. Esteban not only brought technical expertise and structured methodologies but also demonstrated exceptional leadership potential, with a natural ability to manage and guide others at a young age. By the end of his tenure, he had developed a production-ready demo for our business solutions services, which played a significant role in driving nationwide adoption across client engagements. I would highly recommend Esteban for any technology or business initiative - you would be truly fortunate to have him on your team.",
      rating: 5,
      date: "2019",
    },
    {
      name: "James Ball",
      role: "Director of Accounting and Process Automation",
      company: "Solairus Aviation",
      content: "Esteban transformed our month-end reporting process from a two-week ordeal into a streamlined 6-hour workflow. His technical expertise combined with his understanding of business needs made him an invaluable partner. The automation solutions he delivered continue to save us significant time and resources.",
      rating: 5,
      date: "2021",
    },
    {
      name: "Michael Rodriguez",
      role: "Director of IT",
      company: "Fortune 500 Client",
      content: "Working with Esteban at Deloitte was exceptional. His ability to quickly understand complex business processes and translate them into effective automation solutions is remarkable. He generated over $65K in revenue within his first month through his demo presentations alone.",
      rating: 5,
      date: "2019",
    },
    {
      name: "Valerie Deitrick",
      role: "HR Director",
      company: "Solairus Aviation",
      content: "The HR Identity Integration Pipeline Esteban built reduced our sync process from 7 minutes to under 45 seconds. His attention to security and compliance, combined with his technical skills, ensured a seamless integration between our HRIS and identity systems.",
      rating: 5,
      date: "2021",
    },
    {
      name: "David Kim",
      role: "CFO",
      company: "Enterprise Client",
      content: "Esteban benefits reconciliation engine has saved us approximately $30,000 annually by eliminating billing discrepancies. His systematic approach to problem-solving and his ability to deliver measurable ROI makes him a standout consultant.",
      rating: 5,
      date: "2022",
    },
  ],
  es: [
    {
      name: "John King",
      role: "Presidente",
      company: "Solairus Aviation",
      content: "Tuve la fortuna de incorporar a Esteban a nuestra organizacion cuando estabamos entrando al mundo de la automatizacion. Trajo tanto las habilidades tecnicas requeridas como las habilidades de comunicacion para trabajar efectivamente con partes interesadas tecnicas y no tecnicas. Los procesos que diseño y construyo tocaron virtualmente cada aspecto de nuestra organizacion: operaciones de vuelo, RH, logistica y contabilidad. En cada caso, siguio el proyecto desde los requisitos del usuario hasta el diseño del sistema, implementacion, pruebas e integracion en los entornos de produccion, revolucionando todas las areas de nuestra operacion. Su capacidad para adaptarse y usar multiples herramientas lo convierte en una adicion versatil a cualquier proyecto tecnico. Es un gran miembro del equipo y contribuyente solido. Fue un placer tenerlo trabajando para Solairus.",
      rating: 5,
      date: "2022",
    },
    {
      name: "Jeff Ritzinger",
      role: "Vicepresidente de TI",
      company: "Solairus Aviation",
      content: "Esteban reportaba directamente a mi durante su tiempo en Solairus, y puedo hablar de primera mano sobre la calidad de su trabajo tecnico. Fue uno de los ingenieros mas fuertes de mi equipo. Su experiencia en automatizacion, integracion de sistemas y desarrollo de software consistentemente produjo soluciones bien arquitecturadas, escalables y construidas para durar. Tenia un fuerte dominio tanto de los detalles tecnicos como del contexto empresarial mas amplio detras del trabajo, lo que lo hacia inusualmente efectivo para entregar cosas que realmente movian la aguja. Esteban es autodirigido, confiable y genuinamente habil. No dudaria en contratarlo de nuevo. Cualquier organizacion con la suerte de incorporarlo sentira ese impacto muy rapidamente.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Gordon Tran",
      role: "Analista de Seguridad de TI",
      company: "Solairus Aviation",
      content: "Recomendaria altamente a Esteban y con gusto trabajaria con el de nuevo. Esteban tiene gran creatividad tecnica, fuertes habilidades de resolucion de problemas y sobre todo es un jugador de equipo. Un proyecto en el que trabajamos en Solairus, cuando yo era Analista de Seguridad, fue mejorar la precision de nuestras alertas de seguridad. Esteban tomo la iniciativa de disenar un sistema automatizado que correlacionaba fuentes de datos relevantes, reduciendo significativamente el numero de falsos positivos. Su capacidad para entender el problema y desarrollar una solucion practica y escalable fue critica para el exito de nuestro equipo. Una vez mas, recomendaria altamente a Esteban y agradeceria la oportunidad de trabajar con el de nuevo.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Ritesh Gulati",
      role: "Ingeniero de Sistemas de TI e Identidad",
      company: "Solairus Aviation",
      content: "Tuve el placer de trabajar junto a Esteban durante varios años, y su impacto en la organizacion fue imposible de ignorar. Esteban se especializa en robotica, programacion y automatizacion, y los sistemas que construyo tocaron casi cada rincon de la empresa - automatizando nomina y facturacion, procesando artefactos de proveedores y entregando resultados a Finanzas, RH, Operaciones, TI y mas. Estas eran piezas de infraestructura critica de las que la organizacion dependia diariamente. Lo que lo distinguio fue su capacidad para ser dueño de los sistemas completamente, desde el diseño hasta la implementacion y el mantenimiento a largo plazo. Sus contribuciones en las reuniones de equipo fueron exhaustivas y detalladas, lo cual era un reflejo directo de cuan profundamente entendia los sistemas de los que era responsable. Si buscas a alguien que pueda tomar propiedad total de proyectos de automatizacion complejos y mantenerlos funcionando de manera confiable, absolutamente recomendaria a Esteban.",
      rating: 5,
      date: "2022",
    },
    {
      name: "Gustavo Verdezoto Guzman",
      role: "Gerente Senior - Consultoria, Automatizacion de Procesos, BPO, Transformacion Fiscal",
      company: "Deloitte",
      content: "Esteban trabajo en el desarrollo de proyectos de Robotica y Automatizacion para varios clientes, adoptando un enfoque proactivo en su trabajo mientras se enfocaba en la resolucion de problemas y entregando valor agregado a los clientes. Con su alto compromiso de trabajo y contribuciones invaluables, Esteban fue un miembro clave del equipo, proporcionando conocimiento, metodologia y el don de poder gestionar personas. Recomendaria sin dudarlo a Esteban para participar en proyectos de tecnologia y negocios.",
      rating: 5,
      date: "2019",
    },
    {
      name: "Jorge Brito",
      role: "Socio de Soluciones de Negocio",
      company: "Deloitte",
      content: "Tuve el placer de contratar a Esteban y trabajar con el directamente. Durante su tiempo con nosotros, Esteban jugo un papel clave en el desarrollo de proyectos de automatizacion para varios clientes de alto valor, incluyendo empresas Fortune 500. Consistentemente entrego soluciones de automatizacion impactantes dentro de entornos empresariales complejos mientras colaboraba efectivamente con multiples partes interesadas. Esteban aborda su trabajo con una mentalidad proactiva, fuertes habilidades de resolucion de problemas y un claro enfoque en entregar valor a los clientes. Notablemente, dentro de su primer mes, genero mas de seis cifras en ingresos para la empresa - un indicador temprano de su impulso y capacidad. Su compromiso, etica de trabajo y contribuciones rapidamente lo convirtieron en un miembro esencial del equipo. Esteban no solo trajo experiencia tecnica y metodologias estructuradas sino que tambien demostro un potencial de liderazgo excepcional, con una habilidad natural para gestionar y guiar a otros a una edad temprana. Al final de su permanencia, habia desarrollado un demo listo para produccion para nuestros servicios de soluciones de negocio, que jugo un papel significativo en impulsar la adopcion a nivel nacional en los compromisos con clientes. Recomendaria altamente a Esteban para cualquier iniciativa de tecnologia o negocios - serian verdaderamente afortunados de tenerlo en su equipo.",
      rating: 5,
      date: "2019",
    },
    {
      name: "James Ball",
      role: "Director de Contabilidad y Automatizacion de Procesos",
      company: "Solairus Aviation",
      content: "Esteban transformo nuestro proceso de reportes de fin de mes de una odisea de dos semanas a un flujo de trabajo optimizado de 6 horas. Su experiencia tecnica combinada con su comprension de las necesidades del negocio lo convirtieron en un socio invaluable. Las soluciones de automatizacion que entrego continuan ahorrandonos tiempo y recursos significativos.",
      rating: 5,
      date: "2021",
    },
    {
      name: "Michael Rodriguez",
      role: "Director de TI",
      company: "Cliente Fortune 500",
      content: "Trabajar con Esteban en Deloitte fue excepcional. Su capacidad para entender rapidamente procesos de negocio complejos y traducirlos en soluciones de automatizacion efectivas es notable. Genero mas de $65K en ingresos dentro de su primer mes solo a traves de sus presentaciones de demos.",
      rating: 5,
      date: "2019",
    },
    {
      name: "Valerie Deitrick",
      role: "Directora de RH",
      company: "Solairus Aviation",
      content: "El Pipeline de Integracion de Identidad de RH que Esteban construyo redujo nuestro proceso de sincronizacion de 7 minutos a menos de 45 segundos. Su atencion a la seguridad y cumplimiento, combinada con sus habilidades tecnicas, aseguro una integracion perfecta entre nuestro HRIS y sistemas de identidad.",
      rating: 5,
      date: "2021",
    },
    {
      name: "David Kim",
      role: "CFO",
      company: "Cliente Empresarial",
      content: "El motor de reconciliacion de beneficios de Esteban nos ha ahorrado aproximadamente $30,000 anuales al eliminar discrepancias de facturacion. Su enfoque sistematico para la resolucion de problemas y su capacidad para entregar ROI medible lo convierten en un consultor destacado.",
      rating: 5,
      date: "2022",
    },
  ],
}

export default function RecommendationsPage() {
  const { language, t } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    company: "",
    content: "",
    rating: 5,
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const currentTestimonials = testimonials[language]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to submit recommendation")
      }

      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: "", role: "", company: "", content: "", rating: 5 })
      }, 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative min-h-screen">
      <VideoBackground videoId="9HaU8NjH7bI" />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
          <section className="mx-auto max-w-6xl px-6 py-16">
            <div className="max-w-3xl">
              <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
                {t.recommendations.pageLabel}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
                {t.recommendations.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.recommendations.description}
              </p>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 pb-16">
            <div className="grid md:grid-cols-2 gap-8">
              {currentTestimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors relative"
                >
                  <Quote className="absolute top-6 right-6 text-primary/20" size={48} />
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-primary fill-primary" size={16} />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed mb-6">
                    {`"${testimonial.content}"`}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="text-primary" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <Building size={12} />
                        <span>{testimonial.company}</span>
                        <span className="mx-1">|</span>
                        <Calendar size={12} />
                        <span>{testimonial.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 pb-16">
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
                  {t.recommendations.shareExperience}
                </h2>
                <p className="text-muted-foreground text-center mb-8">
                  {t.recommendations.shareExperienceDesc}
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="text-green-500" size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {t.recommendations.thankYou}
                    </h3>
                    <p className="text-muted-foreground">
                      {t.recommendations.submittedForReview}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t.recommendations.yourName}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t.recommendations.yourRole}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="Director of Engineering"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.recommendations.company}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="Acme Corporation"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.recommendations.rating}
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setFormData({ ...formData, rating: star })}
                            className="p-1 hover:scale-110 transition-transform"
                          >
                            <Star
                              size={24}
                              className={star <= formData.rating ? "text-primary fill-primary" : "text-muted-foreground"}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.recommendations.yourRecommendation}
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                        placeholder={t.recommendations.recommendationPlaceholder}
                      />
                    </div>
                    {error && (
                      <p className="text-red-500 text-sm text-center">{error}</p>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send size={18} />
                      {isSubmitting ? t.recommendations.submitting : t.recommendations.submit}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}
