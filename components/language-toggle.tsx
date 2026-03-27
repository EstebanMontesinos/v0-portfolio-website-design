"use client"

import { useLanguage } from "@/lib/language-context"
import { Globe } from "lucide-react"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === "en" ? "es" : "en")}
      className="flex items-center gap-2 px-3 py-2 bg-secondary/80 hover:bg-secondary border border-border rounded-lg transition-all text-sm font-medium hover:border-primary/50"
      title={language === "en" ? "Cambiar a Espanol" : "Switch to English"}
      aria-label={language === "en" ? "Change language to Spanish" : "Cambiar idioma a Ingles"}
    >
      <Globe size={16} className="text-primary" />
      <span className="uppercase font-semibold">{language === "en" ? "ES" : "EN"}</span>
    </button>
  )
}
