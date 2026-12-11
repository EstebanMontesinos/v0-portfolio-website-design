import type { LucideIcon } from "lucide-react"
import {
  Shield, Database, Workflow, TrendingUp, Server, FileSearch, BarChart3, FileText, Receipt, Clock,
  FolderSync, Search, Briefcase, Cpu, Droplets, Mic, FileSpreadsheet, Wind, Eye,
  LayoutDashboard, FileUser, Target, Mail, Globe, Video, MonitorPlay, Send, Layers, Network,
} from "lucide-react"

export type ProjectLink = { label: string; href: string }

export type Project = {
  title: string
  company: string
  description: string
  technologies: string[]
  outcomes: string[]
  featured: boolean
  status?: string
  links?: ProjectLink[]
}

export const projectIcons: Record<string, LucideIcon> = {
  "Month-End Reporting Transformation": TrendingUp,
  "Certify Feed Report Pipeline": Database,
  "Flight Log Verification System": FileSearch,
  "HR Identity Integration Pipeline": Workflow,
  "MFA Testing Automation": Shield,
  "Benefits Billing & Reconciliation Engine": Receipt,
  "Fatigue Meter Safety Analytics": Clock,
  "Reflective Migration & License Cost Optimization": FolderSync,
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
  "Talonk Operations Data Platform": LayoutDashboard,
  "TagResume: AI Resume Optimizer": FileUser,
  "Google Ads Conversion Value Tracking": Target,
  "Gmail Reservation Parser": Mail,
  "IVIQ Booking Website": Globe,
  "AI Virtual Background for OBSBOT Cameras": Video,
  "EpicVideoOverlay": MonitorPlay,
  "AI Job Outreach Agent": Send,
  "Automated Resume Design System": Layers,
  "Milloop: AI Knowledge Layer for Enterprise Data": Network,
  default: Server,
}

const baseProjects: Project[] = [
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
    title: "Reflective Migration & License Cost Optimization",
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

// Recent work, shown first.
const newProjects: Project[] = [
  {
    title: "Talonk Operations Data Platform",
    company: "Talonk Travel · Spark Byte Solutions client",
    description:
      "Built an automated operations data platform for a Cancún luxury airport-transfer company that used to re-key its monthly sales and operations data by hand. Bookings from the WordPress booking plugin and Stripe payment webhooks now flow into a Supabase (PostgreSQL) database as they happen. A two-way Google Sheets view lets the operations team correct provider and cost data in a tool they already know, with edits syncing back to the database, and a Next.js dashboard on Vercel gives management login-protected, real-time access from any device with filters and classification.",
    technologies: ["Supabase", "PostgreSQL", "Next.js", "Stripe Webhooks", "WordPress", "Google Sheets", "Vercel"],
    outcomes: [
      "Replaced manual monthly data entry with automatic capture of every booking and payment",
      "One source of truth for sales and operations data",
      "Sheets view for day-to-day edits plus a real-time web dashboard for management",
    ],
    featured: true,
    links: [{ label: "talonk.com", href: "https://talonk.com" }],
  },
  {
    title: "TagResume: AI Resume Optimizer",
    company: "Personal Product",
    description:
      "Designed and shipped a full-featured AI web app that tailors a resume to a specific job description. It rewrites and keyword-optimizes the resume, generates a matching cover letter, works in English and Spanish, and exports polished DOCX and PDF files, including a single-column ATS-friendly DOCX built for applicant tracking systems. Data is persisted in MongoDB Atlas and the app is deployed to the cloud.",
    technologies: ["LLM Integration", "MongoDB Atlas", "DOCX/PDF Generation", "REST API", "Bilingual (EN/ES)", "Render"],
    outcomes: [
      "End-to-end product: from job description to tailored resume and cover letter",
      "ATS-optimized DOCX export alongside designed formats",
      "Live, publicly available deployment",
    ],
    featured: true,
    links: [
      { label: "Live app", href: "https://tagresume-f028.onrender.com" },
      { label: "GitHub", href: "https://github.com/EstebanMontesinos/TagResume" },
    ],
  },
  {
    title: "Google Ads Conversion Value Tracking",
    company: "Talonk Travel · Spark Byte Solutions client",
    description:
      "Implemented conversion value tracking for a WordPress booking site with Stripe checkout, using Google Tag Manager so that every completed booking reports its actual revenue back to Google Ads. Tested end to end against Stripe test mode before going live.",
    technologies: ["Google Tag Manager", "Google Ads", "Stripe", "WordPress"],
    outcomes: [
      "Ad campaigns can optimize on real booking revenue instead of clicks",
      "Verified safely in Stripe test mode before production",
    ],
    featured: false,
  },
  {
    title: "Gmail Reservation Parser",
    company: "Tourism & Transfer Client",
    description:
      "Built a Google Apps Script automation that reads incoming reservation emails in Gmail, extracts the booking details, and writes them as structured rows in Google Sheets, removing manual copy-and-paste from the reservations workflow.",
    technologies: ["Google Apps Script", "Gmail", "Google Sheets"],
    outcomes: [
      "Eliminated manual transcription of reservation emails",
      "Structured, searchable reservation log",
    ],
    featured: false,
  },
  {
    title: "IVIQ Booking Website",
    company: "IVIQ · Owner",
    description:
      "Built and run the website for IVIQ, a mobile IV therapy service covering Cancún, Playa del Carmen and Tulum. The site presents services and routes customers straight to WhatsApp booking.",
    technologies: ["Next.js", "Supabase", "Vercel"],
    outcomes: [
      "Production website for a live business",
      "Direct WhatsApp booking flow",
    ],
    featured: false,
    links: [{ label: "iviqiv.com", href: "https://iviqiv.com" }],
  },
  {
    title: "AI Virtual Background for OBSBOT Cameras",
    company: "Personal Project",
    description:
      "Windows application that replaces the background of an OBSBOT camera feed with video, using AI person segmentation, and outputs the result to a virtual camera usable in Zoom, Google Meet and Microsoft Teams. Required solving DirectShow driver conflicts, compositing, and a multi-process architecture.",
    technologies: ["Computer Vision", "AI Segmentation", "DirectShow", "Virtual Camera", "Windows"],
    outcomes: [
      "Works as a standard camera in any video-call app",
      "Resolved low-level driver and compositing issues",
    ],
    featured: false,
  },
  {
    title: "EpicVideoOverlay",
    company: "Personal Project",
    description:
      "Electron desktop app that provides a transparent, always-on-top browser overlay, including support for DRM-protected streaming through the castlabs Electron build.",
    technologies: ["Electron", "castlabs ECS", "DRM Streaming", "Desktop"],
    outcomes: [
      "Transparent always-on-top overlay window",
      "DRM-protected streaming support",
    ],
    featured: false,
  },
  {
    title: "AI Job Outreach Agent",
    company: "Personal Project",
    description:
      "Node.js agent that uses the Anthropic Claude API to semi-automate outreach: it drafts personalized messages for each opportunity while keeping a human in the loop for review.",
    technologies: ["Node.js", "Anthropic API", "LLM Agents"],
    outcomes: [
      "Personalized outreach drafts at scale",
      "Human-in-the-loop review before anything is sent",
    ],
    featured: false,
    links: [{ label: "GitHub", href: "https://github.com/EstebanMontesinos/outreach-agent" }],
  },
  {
    title: "Automated Resume Design System",
    company: "Personal Project",
    description:
      "Programmatic document system built with docx.js that generates role-tailored resumes from structured content in a consistent two-column design, producing 20+ variants in English and Spanish.",
    technologies: ["docx.js", "Node.js", "Document Automation"],
    outcomes: [
      "20+ consistent, role-specific resume variants",
      "Bilingual output from a single design system",
    ],
    featured: false,
  },
  {
    title: "Milloop: AI Knowledge Layer for Enterprise Data",
    company: "Product in Development",
    status: "In development",
    description:
      "B2B SaaS platform that uses AI agents to unify structured and unstructured \"last-mile\" enterprise data (chats, emails, audio and documents) into one centralized, queryable knowledge layer. Currently defining the product requirements and system architecture.",
    technologies: ["AI Agents", "LLMs", "Data Architecture", "SaaS"],
    outcomes: [
      "Product requirements and architecture defined",
      "Agent-based ingestion design for unstructured data",
    ],
    featured: false,
    links: [{ label: "GitHub", href: "https://github.com/EstebanMontesinos/milloop" }],
  },
]

const repoLinks: Record<string, ProjectLink[]> = {
  "Automated Virtual Assistant: Codec": [{ label: "GitHub", href: "https://github.com/EstebanMontesinos/VirtualAssistant_Codec" }],
  "Robotics System Architecture": [{ label: "GitHub", href: "https://github.com/EstebanMontesinos/Robotics" }],
  "Flight Helper & Crosswind Calculator": [{ label: "GitHub", href: "https://github.com/EstebanMontesinos/Flight_Helper_CrossWind_Calculator" }],
  "Computer Vision Lane Detection": [{ label: "GitHub", href: "https://github.com/EstebanMontesinos/Computer-Vision-Self-Driving-Car-Project" }],
}

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export const projects: (Project & { slug: string })[] = [...newProjects, ...baseProjects].map((p) => ({
  ...p,
  links: p.links ?? repoLinks[p.title],
  slug: slugify(p.title),
}))

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
