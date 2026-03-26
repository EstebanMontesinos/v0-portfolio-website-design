import { Code, Database, Cpu, Cloud, Workflow, Shield, Brain, Sparkles } from "lucide-react"

const skillCategories = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    skills: ["LLMs", "Prompt Engineering", "AI Agents", "AI Integration", "Applied ML"],
  },
  {
    icon: Sparkles,
    title: "Intelligent Automation",
    skills: ["RPA", "Workflow Automation", "Data Pipelines", "Cloud AI Solutions"],
  },
  {
    icon: Code,
    title: "Languages",
    skills: ["Python", "SQL", "Java", "JavaScript", "C#", "C++", "Ruby"],
  },
  {
    icon: Database,
    title: "Frameworks",
    skills: ["React", "Next.js", "Ruby on Rails", "Django"],
  },
  {
    icon: Cpu,
    title: "Architecture",
    skills: ["Full-Stack Development", "System Design", "REST APIs", "Microservices"],
  },
  {
    icon: Cloud,
    title: "Data & Cloud",
    skills: ["Database Administration", "Data Modeling", "Cloud Workflows", "Digital Transformation"],
  },
  {
    icon: Shield,
    title: "Certifications",
    skills: ["UiPath Certified", "Blue Prism Certified", "CWP (IWA)", "COSGC Award"],
  },
]

export function SkillsSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center space-y-4 mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm">
            Technical Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Skills & Capabilities
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for delivering end-to-end technology solutions 
            that drive measurable business outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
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
