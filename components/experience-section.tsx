import { ExternalLink } from "lucide-react"

const experiences = [
  {
    period: "2022 — Present",
    title: "Founder & Principal Consultant",
    company: "Spark Byte Solutions",
    description:
      "Founded and led a consulting firm delivering automation-driven business solutions. Generated six-figure annual cost savings for enterprise clients.",
    skills: ["Automation", "Consulting", "Business Solutions"],
  },
  {
    period: "2020 — 2022",
    title: "Senior Automation & Systems Software Engineer",
    company: "Solairus Aviation",
    description:
      "Led enterprise automation and integration solutions supporting operations, finance, and compliance. Primary technical owner across full lifecycle development.",
    skills: ["Enterprise Automation", "API Integration", "System Architecture"],
  },
  {
    period: "2019",
    title: "Business Process Solutions Analyst (RPA)",
    company: "Deloitte",
    description:
      "Generated $65K+ revenue within first month through automation solution sales. Developed demo contributing to nationwide adoption.",
    skills: ["RPA", "Business Process", "Sales"],
  },
]

export function ExperienceSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center space-y-4 mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm">
            Career Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Professional Experience
          </h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-[200px_1fr] gap-6 p-6 rounded-xl hover:bg-card/50 transition-colors"
            >
              <div className="text-sm text-muted-foreground font-medium">
                {exp.period}
              </div>
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-muted-foreground flex items-center gap-1">
                      {exp.company}
                      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full"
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
    </section>
  )
}
