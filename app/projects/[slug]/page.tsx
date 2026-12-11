import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle, ExternalLink } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { projects, getProject, projectIcons } from "@/lib/projects"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description.slice(0, 160),
    alternates: { canonical: `/projects/${project.slug}` },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const Icon = projectIcons[project.title] || projectIcons.default
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <div className="relative min-h-screen">
      <VideoBackground videoId="9HaU8NjH7bI" />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
          <article className="mx-auto max-w-4xl px-6 py-12 space-y-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={16} /> All projects
            </Link>

            <header className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                  <Icon className="text-primary" size={32} />
                </div>
                <div>
                  <p className="text-sm text-primary font-medium mb-2">{project.company}</p>
                  <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
                    {project.title}
                  </h1>
                  {project.status && (
                    <span className="inline-block mt-3 text-xs px-2 py-0.5 rounded-full border border-primary/40 text-primary">
                      {project.status}
                    </span>
                  )}
                </div>
              </div>
              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-6">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      {link.label} <ExternalLink size={14} />
                    </a>
                  ))}
                </div>
              )}
            </header>

            <section className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
              <h2 className="text-xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">{project.description}</p>
            </section>

            <div className="grid md:grid-cols-2 gap-8">
              <section className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
                <h2 className="text-xl font-bold text-foreground mb-4">Key Outcomes</h2>
                <ul className="space-y-3">
                  {project.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={16} className="text-primary mt-0.5 shrink-0" />
                      {o}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
                <h2 className="text-xl font-bold text-foreground mb-4">Technologies</h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Discuss a similar project <ArrowRight size={16} />
              </Link>
              <Link
                href={`/projects/${next.slug}`}
                className="inline-flex items-center justify-center gap-2 border border-border bg-card/90 px-6 py-3 rounded-lg font-medium text-foreground hover:border-primary/50 transition-colors"
              >
                Next: {next.title} <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </div>
  )
}
