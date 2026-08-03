export function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Esteban Montesinos",
    jobTitle: "Senior Software Engineer & AI Automation Consultant",
    description:
      "Senior Software Engineer and Business Consultant specializing in AI integration, intelligent automation, and full-stack development. Helping companies save $100K+ through workflow automation.",
    url: "https://www.estebanmontesinos.org",
    sameAs: [
      "https://www.linkedin.com/in/edavidmontesinos",
      "https://github.com/EstebanMontesinos",
    ],
    knowsAbout: [
      "AI Integration",
      "LLM Development",
      "Workflow Automation",
      "Python",
      "TypeScript",
      "React",
      "Next.js",
      "AWS",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "System Architecture",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Western Colorado University",
    },
    worksFor: {
      "@type": "Organization",
      name: "Spark Byte Solutions",
    },
  }

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Spark Byte Solutions",
    description:
      "AI automation consulting and custom software development. Specializing in LLM integration, workflow automation, and full-stack development for businesses looking to optimize operations.",
    founder: {
      "@type": "Person",
      name: "Esteban Montesinos",
    },
    areaServed: ["United States", "Colombia", "Worldwide"],
    serviceType: [
      "AI Automation Consulting",
      "Custom Software Development",
      "LLM Integration",
      "Workflow Automation",
      "RPA Implementation",
      "Full-Stack Development",
    ],
    priceRange: "$$",
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Esteban Montesinos - AI Automation Consultant",
<<<<<<< HEAD
    url: "https://estebanmontesinos.com",
=======
    url: "https://www.estebanmontesinos.org",
>>>>>>> 798d6cf (Modified crawling mechanism)
    description:
      "Portfolio and consulting services for AI automation, LLM integration, and custom software development.",
    author: {
      "@type": "Person",
      name: "Esteban Montesinos",
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
