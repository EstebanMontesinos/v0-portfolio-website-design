"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { PRODUCTS, getLocalizedProduct } from "@/lib/products"
import { Check, Zap, Clock, Calendar } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export default function ServicesPage() {
  const { language, t } = useLanguage()

  return (
    <div className="relative min-h-screen">
      <VideoBackground videoId="9HaU8NjH7bI" />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
          {/* Header Section */}
          <section className="mx-auto max-w-6xl px-6 py-16">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
                {t.services.pageLabel}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
                {t.services.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.services.description}
              </p>
            </div>
          </section>

          {/* Services Grid */}
          <section className="mx-auto max-w-6xl px-6 pb-16">
            <div className="grid md:grid-cols-3 gap-8">
              {PRODUCTS.map((product) => {
                const localizedProduct = getLocalizedProduct(product, language)
                return (
                  <div
                    key={product.id}
                    className={`relative bg-card/90 backdrop-blur-sm border rounded-2xl p-8 flex flex-col ${
                      product.popular 
                        ? "border-primary shadow-lg shadow-primary/10" 
                        : "border-border"
                    }`}
                  >
                    {product.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                          {t.services.mostPopular}
                        </span>
                      </div>
                    )}
                    
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {localizedProduct.name}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {localizedProduct.description}
                      </p>
                    </div>

                    <div className="mb-6">
                      <span className="text-4xl font-bold text-foreground">
                        ${(localizedProduct.priceInCents / 100).toFixed(0)}
                      </span>
                      <span className="text-muted-foreground ml-1">USD</span>
                    </div>

                    <ul className="space-y-3 mb-8 flex-1">
                      {localizedProduct.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="text-primary shrink-0 mt-0.5" size={18} />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/services/checkout?product=${product.id}`}
                      className={`w-full py-3 px-6 rounded-lg font-medium text-center transition-all ${
                        product.popular
                          ? "bg-primary text-primary-foreground hover:opacity-90"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {t.services.bookNow}
                    </Link>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Features Section */}
          <section className="mx-auto max-w-6xl px-6 py-16">
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-foreground text-center mb-12">
                {t.services.whatToExpect}
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Calendar className="text-primary" size={28} />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{t.services.easyScheduling}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t.services.easySchedulingDesc}
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Zap className="text-primary" size={28} />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{t.services.actionableInsights}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t.services.actionableInsightsDesc}
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Clock className="text-primary" size={28} />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{t.services.followUpSupport}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t.services.followUpSupportDesc}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mx-auto max-w-6xl px-6 py-16">
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                {t.services.customEngagement}
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                {t.services.customEngagementDesc}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                {t.services.contactMe}
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}
