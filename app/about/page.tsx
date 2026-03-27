import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { YouTubeEmbed } from "@/components/youtube-embed"
import { GraduationCap, Award, Languages, Briefcase, Brain, Cpu, Cloud, Workflow } from "lucide-react"

const experiences = [
  {
    period: "Jul 2022 – Present",
    title: "Founder & Principal Consultant (CEO)",
    company: "Spark Byte Solutions",
    highlights: [
      "Founded and led a consulting firm delivering automation-driven and AI-powered business solutions",
      "Generated six-figure annual cost savings for enterprise clients, including Solairus Aviation",
      "Led full lifecycle delivery of scalable, production-grade solutions across finance, operations, and identity systems",
      "Pioneered AI integration strategies including LLM implementation, prompt engineering, and intelligent automation",
      "Acted as a strategic partner to stakeholders, translating business needs into high-impact technical solutions",
    ],
  },
  {
    period: "Jun 2020 – Jun 2022",
    title: "Senior Automation & Systems Software Engineer",
    company: "Solairus Aviation",
    highlights: [
      "Led enterprise automation and integration solutions supporting operations, finance, and compliance",
      "Served as primary technical owner across full lifecycle development",
      "Re-engineered processes through API-driven automation improving scalability and governance",
      "Built data pipelines and document processing systems with applied machine learning capabilities",
    ],
  },
  {
    period: "Sep 2019 – May 2020",
    title: "Head Robotics Department",
    company: "Western Colorado University",
    highlights: [
      "Led a team of 5 engineers to design and deliver a robotics system",
      "Managed project planning, timelines, and milestones",
      "Oversaw system architecture, integration, and testing",
    ],
  },
  {
    period: "Jun 2019 – Aug 2019",
    title: "Business Process Solutions Analyst (RPA)",
    company: "Deloitte",
    highlights: [
      "Generated $65K+ revenue within first month through automation solution sales",
      "Developed demo contributing to nationwide adoption",
      "Supported Fortune 500 client engagements",
    ],
  },
  {
    period: "Oct 2018 – May 2019",
    title: "Robotics Software Developer",
    company: "Western Colorado University",
    highlights: [
      "Developed and tested software for robotic systems",
      "Collaborated on embedded system integration and optimization",
    ],
  },
  {
    period: "May 2018 – Sep 2018",
    title: "Full Stack Developer, IoT & DBA",
    company: "Water Check EC",
    highlights: [
      "Built end-to-end IoT systems for real-time data collection",
      "Developed full-stack applications integrating hardware and software",
      "Improved UX by 52% through system optimization",
    ],
  },
  {
    period: "Oct 2017 – Feb 2018",
    title: "Full Stack Developer & DBA",
    company: "Beldolceamore EC",
    highlights: [
      "Increased conversion rates by 6% through UX improvements",
      "Built database systems supporting transactions and reporting",
    ],
  },
]

const aiCapabilities = [
  { icon: Brain, title: "LLMs & Prompt Engineering", description: "Designing and optimizing prompts for large language models to deliver precise, context-aware outputs" },
  { icon: Cpu, title: "AI Agents & Integration", description: "Building autonomous AI agents and seamlessly integrating AI capabilities into existing systems" },
  { icon: Workflow, title: "Intelligent Automation", description: "Combining RPA with AI to create smart, adaptive automation solutions" },
  { icon: Cloud, title: "Cloud AI Solutions", description: "Deploying scalable AI solutions on cloud platforms with data pipelines and ML operations" },
]

const certifications = [
  "UiPath Certified Developer",
  "Blue Prism Certified Developer",
  "Certified Web Professional (IWA)",
  "COSGC Award",
]

const awards = ["Dean&apos;s List (2019, 2020)", "COSGC Award"]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        {/* Header Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              About Me
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              Esteban Montesinos
            </h1>
            <p className="text-xl text-primary/90 font-medium mb-6">
              Software Engineer & Business-Focused Consultant
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              With over six years of experience delivering end-to-end technology solutions, 
              I specialize in system architecture, full-stack development, intelligent automation, 
              and AI integration. My expertise spans LLMs, prompt engineering, AI agents, data pipelines, 
              applied machine learning, and cloud AI solutions. I am driven by a singular focus: 
              delivering measurable business impact through strategic technical excellence.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              From founding Spark Byte Solutions to engineering enterprise systems at Solairus Aviation 
              and consulting at Deloitte, I have consistently bridged the gap between complex technical 
              challenges and tangible business outcomes. I approach every engagement with a strategic 
              mindset, hands-on technical expertise, and an unwavering commitment to driving efficiency, 
              scalability, and growth for the organizations I serve.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether architecting AI-powered automation systems, leading cross-functional engineering teams, 
              or advising executive stakeholders on digital transformation, I bring a unique combination 
              of technical depth and business acumen that translates vision into results.
            </p>
          </div>
        </section>

        {/* Video Section */}
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">
              Featured Introduction
            </h2>
            <p className="text-muted-foreground">
              Learn more about my approach to technology and business solutions
            </p>
          </div>
          <YouTubeEmbed videoId="9HaU8NjH7bI" title="Esteban Montesinos - Introduction" />
        </section>

        {/* AI Capabilities Section */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-8">
            AI & Intelligent Automation Expertise
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiCapabilities.map((capability) => (
              <div key={capability.title} className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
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
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <GraduationCap className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">Education</h3>
              </div>
              <p className="text-foreground font-medium">BS Computer Science</p>
              <p className="text-sm text-muted-foreground">Cybersecurity Focus</p>
              <p className="text-sm text-muted-foreground">Western Colorado University</p>
              <p className="text-sm text-primary mt-2">GPA: 3.7</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Award className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">Certifications</h3>
              </div>
              <ul className="space-y-1">
                {certifications.map((cert) => (
                  <li key={cert} className="text-sm text-muted-foreground">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Languages className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">Languages</h3>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-foreground">English, Spanish</p>
                  <p className="text-xs text-primary">Fluent</p>
                </div>
                <div>
                  <p className="text-sm text-foreground">French, Arabic</p>
                  <p className="text-xs text-muted-foreground">Basic</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Briefcase className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold text-foreground">Awards</h3>
              </div>
              <ul className="space-y-1">
                <li className="text-sm text-muted-foreground">Dean&apos;s List (2019, 2020)</li>
                <li className="text-sm text-muted-foreground">COSGC Award</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-12">
            Professional Experience
          </h2>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-border">
                <div className="absolute left-0 top-0 w-3 h-3 -translate-x-[7px] bg-primary rounded-full" />
                <div className="space-y-3">
                  <span className="text-sm text-primary font-medium">{exp.period}</span>
                  <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                  <ul className="space-y-2 pt-2">
                    {exp.highlights.map((highlight, i) => (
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
