"use client"

import { useLanguage } from "@/lib/language-context"
import { Globe } from "lucide-react"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === "en" ? "es" : "en")}
      className="flex items-center gap-2 px-3 py-2 bg-secondary/80 hover:bg-secondary rounded-lg transition-colors text-sm font-medium"
      title={language === "en" ? "Cambiar a Espanol" : "Switch to English"}
    >
      <Globe size={16} className="text-primary" />
      <span className="uppercase">{language === "en" ? "ES" : "EN"}</span>
    </button>
  )
}
