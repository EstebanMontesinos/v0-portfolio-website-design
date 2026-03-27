import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center pt-20">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative shrink-0">
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-lg shadow-primary/10">
                    <Image
                      src="/images/profile.jpg"
                      alt="Esteban Montesinos"
                      width={112}
                      height={112}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-background" title="Available for work" />
                </div>
                <div>
                  <p className="text-primary font-medium tracking-wide uppercase text-sm mb-1">
                    Software Engineer & Business Consultant
                  </p>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
                    Esteban Montesinos
                  </h1>
                </div>
              </div>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                6+ years crafting end-to-end solutions in AI integration, intelligent automation, 
                full-stack development, and system architecture. Transforming complex challenges 
                into measurable business success.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                View Projects
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-3xl" />
              <div className="relative bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="space-y-2">
                  <div className="h-3 w-3/4 bg-muted rounded" />
                  <div className="h-3 w-1/2 bg-muted rounded" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-secondary rounded-lg p-4 space-y-2">
                    <div className="text-3xl font-bold text-primary">6+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="bg-secondary rounded-lg p-4 space-y-2">
                    <div className="text-3xl font-bold text-primary">$100K+</div>
                    <div className="text-sm text-muted-foreground">Client Savings</div>
                  </div>
                  <div className="bg-secondary rounded-lg p-4 space-y-2">
                    <div className="text-3xl font-bold text-primary">52%</div>
                    <div className="text-sm text-muted-foreground">UX Improvement</div>
                  </div>
                  <div className="bg-secondary rounded-lg p-4 space-y-2">
                    <div className="text-3xl font-bold text-primary">$65K</div>
                    <div className="text-sm text-muted-foreground">Revenue Month 1</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
