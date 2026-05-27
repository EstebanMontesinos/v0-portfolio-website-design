"use client"

import { Code, Database, Cpu, Cloud, Workflow, Shield, Brain, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const skillCategories = {
  en: [
    {
      icon: Brain,
      title: "AI & Machine Learning",
      skills: ["LLMs", "OpenAI APIs", "LangChain", "Prompt Engineering", "RAG", "Vector DBs", "AI Agents"],
    },
    {
      icon: Sparkles,
      title: "Intelligent Automation",
      skills: ["Workflow Automation", "Data Pipelines", "ETL", "Process Optimization", "Event-Driven Architecture"],
    },
    {
      icon: Code,
      title: "Languages",
      skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Go", "C#", "Rust"],
    },
    {
      icon: Database,
      title: "Frameworks & Libraries",
      skills: ["React", "Next.js", "Node.js", "FastAPI", "Django", "NestJS", "Express.js"],
    },
    {
      icon: Cpu,
      title: "Architecture & APIs",
      skills: ["System Design", "REST APIs", "GraphQL", "Microservices", "Distributed Systems", "WebSockets"],
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "CI/CD", "GitHub Actions", "Linux"],
    },
    {
      icon: Shield,
      title: "Databases & Storage",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "DynamoDB", "Firebase"],
    },
  ],
  es: [
    {
      icon: Brain,
      title: "IA y Machine Learning",
      skills: ["LLMs", "OpenAI APIs", "LangChain", "Ingenieria de Prompts", "RAG", "Vector DBs", "Agentes de IA"],
    },
    {
      icon: Sparkles,
      title: "Automatizacion Inteligente",
      skills: ["Automatizacion de Flujos", "Pipelines de Datos", "ETL", "Optimizacion de Procesos", "Arquitectura Event-Driven"],
    },
    {
      icon: Code,
      title: "Lenguajes",
      skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Go", "C#", "Rust"],
    },
    {
      icon: Database,
      title: "Frameworks y Librerias",
      skills: ["React", "Next.js", "Node.js", "FastAPI", "Django", "NestJS", "Express.js"],
    },
    {
      icon: Cpu,
      title: "Arquitectura y APIs",
      skills: ["Diseño de Sistemas", "REST APIs", "GraphQL", "Microservicios", "Sistemas Distribuidos", "WebSockets"],
    },
    {
      icon: Cloud,
      title: "Cloud y DevOps",
      skills: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "CI/CD", "GitHub Actions", "Linux"],
    },
    {
      icon: Shield,
      title: "Bases de Datos y Almacenamiento",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "DynamoDB", "Firebase"],
    },
  ],
}

export function SkillsSection() {
  const { language } = useLanguage()
  const currentSkills = skillCategories[language]

  return (
    <section className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center space-y-4 mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm">
            {language === "es" ? "Experiencia Tecnica" : "Technical Expertise"}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {language === "es" ? "Habilidades y Capacidades" : "Skills & Capabilities"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === "es" 
              ? "Un conjunto completo de herramientas para entregar soluciones tecnologicas de principio a fin que generan resultados empresariales medibles."
              : "A comprehensive toolkit for delivering end-to-end technology solutions that drive measurable business outcomes."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentSkills.map((category) => (
            <div
              key={category.title}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <category.icon className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-3 py-1 bg-secondary text-secondary-foreground rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
