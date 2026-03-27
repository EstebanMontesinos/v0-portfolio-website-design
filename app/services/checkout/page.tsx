"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoBackground } from "@/components/video-background"
import { PRODUCTS } from "@/lib/products"
import Checkout from "@/components/checkout"
import Link from "next/link"
import { ArrowLeft, Shield, Lock } from "lucide-react"

function CheckoutContent() {
  const searchParams = useSearchParams()
  const productId = searchParams.get("product")
  
  const product = PRODUCTS.find((p) => p.id === productId)

  if (!product) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-foreground mb-4">Product not found</h2>
        <p className="text-muted-foreground mb-8">
          The requested service could not be found. Please select a service from our offerings.
        </p>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          <ArrowLeft size={18} />
          Back to Services
        </Link>
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Order Summary */}
      <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft size={18} />
          Back to Services
        </Link>
        
        <h2 className="text-2xl font-bold text-foreground mb-2">Order Summary</h2>
        <p className="text-muted-foreground mb-8">Review your selection before checkout</p>
        
        <div className="border-t border-border pt-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-semibold text-foreground">{product.name}</h3>
              <p className="text-sm text-muted-foreground">{product.description}</p>
            </div>
            <span className="text-xl font-bold text-foreground">
              ${(product.priceInCents / 100).toFixed(0)}
            </span>
          </div>
          
          <ul className="space-y-2 mb-6">
            {product.features.map((feature) => (
              <li key={feature} className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
          
          <div className="border-t border-border pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-foreground">Total</span>
              <span className="text-2xl font-bold text-foreground">
                ${(product.priceInCents / 100).toFixed(0)} USD
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-primary" />
            <span>Secure checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-primary" />
            <span>SSL encrypted</span>
          </div>
        </div>
      </div>

      {/* Stripe Checkout */}
      <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-6">Payment Details</h2>
        <Checkout productId={product.id} />
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <div className="relative min-h-screen">
      <VideoBackground videoId="9HaU8NjH7bI" />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
          <section className="mx-auto max-w-6xl px-6 py-16">
            <Suspense fallback={
              <div className="text-center py-16">
                <div className="animate-pulse">
                  <div className="h-8 bg-muted rounded w-48 mx-auto mb-4" />
                  <div className="h-4 bg-muted rounded w-64 mx-auto" />
                </div>
              </div>
            }>
              <CheckoutContent />
            </Suspense>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}
