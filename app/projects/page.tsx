import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { ExternalLink, ArrowRight, Shield, Database, Workflow, TrendingUp, Server, FileSearch, Plane, Users, Calculator, BarChart3, FileText, Bot, Receipt, Clock, FolderSync, Search, Briefcase, Cpu, Droplets, Mic, FileSpreadsheet, Wind, Eye } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const projectIcons: Record<string, React.ElementType> = {
  "Month-End Reporting Transformation": TrendingUp,
  "Certify Feed Report Pipeline": Database,
  "Flight Log Verification System": FileSearch,
  "HR Identity Integration Pipeline": Workflow,
  "MFA Testing Automation": Shield,
  "Benefits Billing & Reconciliation Engine": Receipt,
  "Fatigue Meter Safety Analytics": Clock,
  "Reflective Process Cost Optimization": FolderSync,
  "Taleo to ICIMS Migration": Search,
  "Conformity Search Document Engine": FileText,
  "Business Process Automation Suite": Briefcase,
  "RPA Sales Demonstration Platform": BarChart3,
  "Robotics System Architecture": Cpu,
  "IoT Data Collection Platform": Droplets,
  "Automated Virtual Assistant: Codec": Mic,
  "Tax Automation Robot": FileSpreadsheet,
  "Flight Helper & Crosswind Calculator": Wind,
  "Computer Vision Lane Detection": Eye,
  default: Server,
}

const projects = [
  {
    title: "Month-End Reporting Transformation",
    company: "Solairus Aviation",
    description:
      "Took ownership of a failing, undocumented enterprise reporting process and transformed it into a robust, scalable automation. Reconstructed missing logic, migrated legacy components to modern Chrome-based automation, and optimized Excel automation stability via framework tuning.",
    technologies: ["Automation", "Excel Automation", "Process Re-engineering", "Chrome Automation"],
    outcomes: [
      "Reduced runtime from ~2 weeks to ~6 hours (~98% improvement)",
      "Delivered urgent production run within 12 hours during refactor",
      "Created fully documented, supportable system",
    ],
    featured: true,
  },
  {
    title: "Certify Feed Report Pipeline",
    company: "Solairus Aviation",
    description:
      "Redesigned a critical daily financial reporting pipeline to dramatically improve speed and reliability. Replaced legacy Excel dependencies with API/database-driven architecture, built failover mechanisms, and implemented automated FTP uploads with stakeholder notifications.",
    technologies: ["Automation", "REST APIs", "SQL", "FTP Automation", "Data Pipelines"],
    outcomes: [
      "Reduced runtime from 10-15 minutes to ~40-55 seconds",
      "Eliminated manual bottlenecks and increased system resilience",
      "Delivered scalable, modernized reporting pipeline",
    ],
    featured: true,
  },
  {
    title: "Flight Log Verification System",
    company: "Solairus Aviation",
    description:
      "Engineered a mission-critical automation for validating aviation flight logs, ensuring compliance, accuracy, and synchronization across operational systems. Diagnosed and resolved a critical stack overflow issue by re-architecting recursive logic into optimized structures.",
    technologies: ["Automation", "Avianis Integration", "API-driven Architecture", "Compliance Systems"],
    outcomes: [
      "Eliminated execution failures and recursion risks",
      "Increased throughput for compliance-critical workflow",
      "Ensured consistent and auditable verification processes",
    ],
    featured: true,
  },
  {
    title: "HR Identity Integration Pipeline",
    company: "Solairus Aviation",
    description:
      "Engineered a scalable integration pipeline to synchronize HRIS and identity systems (Paycom to Okta). Designed handling for 6 distinct exception classes and replaced inefficient logic with indexed filtering algorithms to solve performance bottlenecks.",
    technologies: ["Automation", "Okta API", "Paycom Integration", "Data Transformation"],
    outcomes: [
      "Reduced runtime from 6-7 minutes to ~30-45 seconds",
      "Improved compliance and downstream data quality",
      "Created reusable integration architecture for HR systems",
    ],
    featured: true,
  },
  {
    title: "MFA Testing Automation",
    company: "Solairus Aviation",
    description:
      "Designed an automated framework to test and monitor MFA compliance organization-wide. Built a randomized selection algorithm ensuring equitable departmental coverage, collected and analyzed results to identify risk patterns, and architected the system to run securely on a dedicated VM over VPN.",
    technologies: ["Automation", "Security Testing", "Risk Analytics", "VPN Infrastructure", "Randomization Algorithms"],
    outcomes: [
      "Established scalable, unbiased MFA testing framework",
      "Improved organizational security posture and training insights",
      "Successfully validated through internal testing - ready for deployment",
    ],
    featured: true,
  },
  {
    title: "Benefits Billing & Reconciliation Engine",
    company: "Solairus Aviation",
    description:
      "Built a precision-focused automation to eliminate reconciliation errors and improve financial oversight. Compared provider invoices with Paycom reports, flagged discrepancies, and automated exception routing for targeted resolution.",
    technologies: ["Automation", "Paycom", "Financial Reconciliation", "Data Validation"],
    outcomes: [
      "Generated ~$30K annual savings",
      "Eliminated recurring reconciliation errors",
      "Reduced manual review workload significantly",
    ],
    featured: false,
  },
  {
    title: "Fatigue Meter Safety Analytics",
    company: "Solairus Aviation",
    description:
      "Developed a data-driven automation enhancing operational safety by proactively identifying fatigue risks across flight crews. Integrated with Pulsar FatigueMeter API for real-time risk analysis and generated actionable reports for leadership.",
    technologies: ["Automation", "Pulsar API", "Predictive Analytics", "Safety Compliance"],
    outcomes: [
      "Enabled proactive fatigue risk mitigation",
      "Improved scheduling decisions and safety compliance",
      "Transformed raw data into operational intelligence",
    ],
    featured: false,
  },
  {
    title: "Reflective Process Cost Optimization",
    company: "Solairus Aviation",
    description:
      "Led a critical system migration that directly reduced operational costs and improved data integrity. Built peer-to-peer FTP architecture, resolved UUID mismatches across systems, and automated user lifecycle management.",
    technologies: ["Automation", "FTP Architecture", "UUID Resolution", "User Lifecycle Management"],
    outcomes: [
      "Delivered ~$42K annual savings",
      "Reduced active users from ~1,100 to 857",
      "Created standardized, auditable HR data pipeline",
    ],
    featured: false,
  },
  {
    title: "Taleo to ICIMS Migration",
    company: "Solairus Aviation",
    description:
      "Executed a high-pressure, large-scale data migration (~100K records) under extreme time constraints. Processed thousands of compressed files, reconstructed datasets, cross-referenced attachments, and implemented tracking for data integrity.",
    technologies: ["Automation", "Data Migration", "File Processing", "ICIMS Integration"],
    outcomes: [
      "Migrated ~100,000 records with ~99.6% success rate",
      "Delivered within ~1.5 days despite fragmented sources",
      "Ensured auditability and clean transition to ICIMS",
    ],
    featured: false,
  },
  {
    title: "Conformity Search Document Engine",
    company: "Solairus Aviation",
    description:
      "Built a scalable automation to perform high-volume, structured searches across aviation documentation. Automated Adobe Acrobat workflows, extracted results into structured CSV outputs, and enabled parallel processing for multi-file handling.",
    technologies: ["Automation", "Adobe Acrobat", "Document Intelligence", "Parallel Processing"],
    outcomes: [
      "Reduced manual document validation effort dramatically",
      "Delivered fast, auditable, repeatable reporting",
      "Increased accuracy in compliance verification workflows",
    ],
    featured: false,
  },
  {
    title: "Business Process Automation Suite",
    company: "Spark Byte Solutions",
    description:
      "Built scalable, production-grade automation and AI-powered solutions for enterprise clients. Focused on workflow optimization across finance and operations, delivering measurable ROI through strategic technical implementation.",
    technologies: ["RPA", "AI Integration", "Python", "LLMs", "Database Systems"],
    outcomes: [
      "Delivered solutions to Fortune 500 companies",
      "Achieved rapid time-to-value for clients",
      "Built reusable automation frameworks",
    ],
    featured: false,
  },
  {
    title: "RPA Sales Demonstration Platform",
    company: "Deloitte",
    description:
      "Developed a compelling automation demonstration that showcased RPA capabilities to potential clients. The demo contributed to nationwide adoption and helped secure significant client engagements.",
    technologies: ["Automation", "UiPath", "Process Automation"],
    outcomes: [
      "Generated $65K+ revenue in first month",
      "Contributed to nationwide adoption",
      "Supported Fortune 500 client wins",
    ],
    featured: false,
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
    title: "Automated Virtual Assistant: Codec",
    company: "Personal Project",
    description:
      "Developed a voice-activated virtual assistant in Python leveraging natural language processing (NLP), speech recognition, and text-to-speech technologies. Integrated multiple APIs to automate tasks such as email handling, web navigation, real-time weather retrieval, YouTube content streaming, and Wikipedia data extraction.",
    technologies: ["Python", "NLP", "Speech Recognition", "Text-to-Speech", "API Integration"],
    outcomes: [
      "Built modular and scalable architecture",
      "Enabled seamless human-computer interaction",
      "Integrated multiple third-party APIs",
    ],
    featured: false,
  },
  {
    title: "Tax Automation Robot",
    company: "Enterprise Solution",
    description:
      "Engineered an RPA-style automation solution to dynamically retrieve and process tax documents from enterprise systems, including ERP platforms such as SAP. Implemented multi-format data handling and workflow automation to reduce manual intervention and improve accuracy.",
    technologies: ["RPA", "SAP Integration", "Data Processing", "Workflow Automation", "ERP Systems"],
    outcomes: [
      "Reduced manual intervention in tax compliance",
      "Improved accuracy in document processing",
      "Enhanced operational efficiency",
    ],
    featured: false,
  },
  {
    title: "Flight Helper & Crosswind Calculator",
    company: "Aviation Tools",
    description:
      "Built a full-stack web application using HTML, Bootstrap, and Python Flask to support flight log management and aviation-specific calculations. Developed a crosswind and headwind component calculator to improve flight planning and situational awareness.",
    technologies: ["Python", "Flask", "HTML", "Bootstrap", "Aviation"],
    outcomes: [
      "Improved flight planning accuracy",
      "Enhanced pilot situational awareness",
      "Responsive UI for field use",
    ],
    featured: false,
  },
  {
    title: "Computer Vision Lane Detection",
    company: "Autonomous Systems",
    description:
      "Designed and implemented a real-time lane detection system using Python and OpenCV, applying advanced computer vision techniques. Developed a full perception pipeline including image preprocessing, Canny edge detection, ROI segmentation, and Hough Transform for lane identification.",
    technologies: ["Python", "OpenCV", "Computer Vision", "Image Processing", "Autonomous Driving"],
    outcomes: [
      "Achieved real-time lane detection",
      "Optimized for varying environmental conditions",
      "Built complete perception pipeline",
    ],
    featured: false,
  },
]

export default function ProjectsPage() {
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
                15+ Projects
              </div>
            </div>
            <div className="flex-1">
              <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
                Portfolio
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
                Selected Projects
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A showcase of impactful projects demonstrating expertise in automation, 
                AI integration, system architecture, and full-stack development. Each project 
                reflects a strategic approach to solving complex business challenges with 
                measurable outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Featured Work</h2>
          <div className="grid gap-8">
            {featuredProjects.map((project, index) => {
              const IconComponent = projectIcons[project.title] || projectIcons.default
              return (
              <div
                key={index}
                className="group bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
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
            )})}
          </div>
        </section>

        {/* Architecture Diagram Section */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
            <h2 className="text-xl font-bold text-foreground mb-6">Technical Approach</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Database className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">Data Architecture</h3>
                <p className="text-xs text-muted-foreground">API-driven data pipelines with robust error handling</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Workflow className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">Process Automation</h3>
                <p className="text-xs text-muted-foreground">Intelligent workflows reducing manual intervention</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Shield className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">Security & Compliance</h3>
                <p className="text-xs text-muted-foreground">Secure infrastructure with audit-ready processes</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2">Measurable Impact</h3>
                <p className="text-xs text-muted-foreground">Quantifiable ROI and performance improvements</p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Projects */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Additional Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => {
              const IconComponent = projectIcons[project.title] || projectIcons.default
              return (
              <div
                key={index}
                className="group bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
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
            )})}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 text-center">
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
    </div>
  )
}
