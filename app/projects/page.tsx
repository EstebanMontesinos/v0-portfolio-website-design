import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ExternalLink, ArrowRight } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Enterprise Automation Platform",
    company: "Solairus Aviation",
    description:
      "Designed and implemented a comprehensive automation platform that streamlined operations across finance, compliance, and identity management. The solution integrated with existing enterprise systems via API-driven architecture.",
    technologies: ["Python", "REST APIs", "UiPath", "SQL", "Cloud Workflows"],
    outcomes: [
      "Generated six-figure annual cost savings",
      "Reduced manual processing time by 80%",
      "Improved data accuracy and compliance",
    ],
    featured: true,
  },
  {
    title: "Business Process Automation Suite",
    company: "Spark Byte Solutions",
    description:
      "Built scalable, production-grade automation solutions for enterprise clients. Focused on workflow optimization across finance and operations, delivering measurable ROI through strategic technical implementation.",
    technologies: ["RPA", "API Integration", "Python", "Database Systems"],
    outcomes: [
      "Delivered solutions to Fortune 500 companies",
      "Achieved rapid time-to-value for clients",
      "Built reusable automation frameworks",
    ],
    featured: true,
  },
  {
    title: "RPA Sales Demonstration Platform",
    company: "Deloitte",
    description:
      "Developed a compelling automation demonstration that showcased RPA capabilities to potential clients. The demo contributed to nationwide adoption and helped secure significant client engagements.",
    technologies: ["Blue Prism", "UiPath", "Process Automation"],
    outcomes: [
      "Generated $65K+ revenue in first month",
      "Contributed to nationwide adoption",
      "Supported Fortune 500 client wins",
    ],
    featured: true,
  },
  {
    title: "Robotics System Architecture",
    company: "Western Colorado University",
    description:
      "Led a team of 5 engineers in designing and delivering a complete robotics system. Oversaw architecture decisions, integration testing, and project management from concept to deployment.",
    technologies: ["C++", "Embedded Systems", "Robotics", "System Design"],
    outcomes: [
      "Successfully delivered functional robotics system",
      "Managed team of 5 engineers",
      "Completed within project timeline",
    ],
    featured: false,
  },
  {
    title: "IoT Data Collection Platform",
    company: "Water Check EC",
    description:
      "Built an end-to-end IoT system for real-time environmental data collection. The full-stack application integrated hardware sensors with a user-friendly web interface for data visualization and analysis.",
    technologies: ["JavaScript", "IoT", "Full-Stack", "Database Design"],
    outcomes: [
      "Improved UX by 52%",
      "Enabled real-time data monitoring",
      "Integrated hardware and software seamlessly",
    ],
    featured: false,
  },
  {
    title: "E-Commerce Platform Optimization",
    company: "Beldolceamore EC",
    description:
      "Developed and optimized a full-stack e-commerce platform with focus on user experience and conversion optimization. Built robust database systems to support transactions and reporting.",
    technologies: ["Full-Stack", "Database Administration", "UX Design"],
    outcomes: [
      "Increased conversion rates by 6%",
      "Built scalable transaction system",
      "Improved reporting capabilities",
    ],
    featured: false,
  },
]

export default function ProjectsPage() {
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        {/* Header Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Portfolio
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              Selected Projects
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A showcase of impactful projects demonstrating expertise in automation, 
              system architecture, and full-stack development. Each project reflects 
              a strategic approach to solving complex business challenges.
            </p>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Featured Work</h2>
          <div className="grid gap-8">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
              >
                <div className="grid lg:grid-cols-[1fr_300px] gap-8">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-primary font-medium mb-2">
                        {project.company}
                      </p>
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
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
                      Key Outcomes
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
              </div>
            ))}
          </div>
        </section>

        {/* Other Projects */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Additional Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
              >
                <p className="text-xs text-primary font-medium mb-2">{project.company}</p>
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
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
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Interested in Working Together?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities 
              to be part of your vision.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Get in Touch
              <ExternalLink size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
