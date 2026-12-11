"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { ExternalLink, ArrowRight, Shield, Database, Workflow, TrendingUp } from "lucide-react"
import { projects, projectIcons } from "@/lib/projects"
import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export default function ProjectsPage() {
  const { t } = useLanguage()
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <div className="relative min-h-screen">
      <VideoBackground videoId="9HaU8NjH7bI" />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
        {/* Header Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="relative shrink-0">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-primary/30">
                <Image
                  src="/images/profile.jpg"
                  alt="Esteban Montesinos"
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                25+ Projects
              </div>
            </div>
            <div className="flex-1">
              <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
                {t.projects.pageLabel}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
                {t.projects.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.projects.description}
              </p>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">{t.projects.featuredWork}</h2>
          <div className="grid gap-8">
            {featuredProjects.map((project, index) => {
              const IconComponent = projectIcons[project.title] || projectIcons.default
              return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="block group bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
              >
                <div className="grid lg:grid-cols-[1fr_300px] gap-8">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                        <IconComponent className="text-primary" size={28} />
                      </div>
                      <div>
                        <p className="text-sm text-primary font-medium mb-2">
                          {project.company}
                        </p>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-6">
                    <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                      {t.projects.keyOutcomes}
                    </h4>
                    <ul className="space-y-3">
                      {project.outcomes.map((outcome, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <ArrowRight size={14} className="text-primary mt-1 shrink-0" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  View project details <ArrowRight size={14} />
                </p>
              </Link>
            )})}
          </div>
        </section>

        {/* Architecture Diagram Section */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-6">{t.projects.technicalApproach}</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Database className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">{t.projects.dataArchitecture}</h3>
                <p className="text-xs text-muted-foreground">{t.projects.dataArchitectureDesc}</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Workflow className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">{t.projects.processAutomation}</h3>
                <p className="text-xs text-muted-foreground">{t.projects.processAutomationDesc}</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Shield className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">{t.projects.securityCompliance}</h3>
                <p className="text-xs text-muted-foreground">{t.projects.securityComplianceDesc}</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">{t.projects.businessImpact}</h3>
                <p className="text-xs text-muted-foreground">{t.projects.businessImpactDesc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Projects */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">{t.projects.otherProjects}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => {
              const IconComponent = projectIcons[project.title] || projectIcons.default
              return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="flex flex-col group bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <IconComponent className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-primary font-medium mb-1">{project.company}</p>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
                {project.status && (
                  <span className="inline-block mb-3 text-xs px-2 py-0.5 rounded-full border border-primary/40 text-primary">
                    {project.status}
                  </span>
                )}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
                  Details <ArrowRight size={12} />
                </p>
              </Link>
            )})}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {t.projects.viewAllProjects}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t.projects.viewAllDescription}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              {t.projects.discussProject}
              <ExternalLink size={18} />
            </Link>
          </div>
        </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}
