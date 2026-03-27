import type { Language } from "./translations"

export interface Product {
  id: string
  name: { en: string; es: string }
  description: { en: string; es: string }
  priceInCents: number
  features: { en: string[]; es: string[] }
  popular?: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: 'consultation-1hr',
    name: {
      en: '1-Hour Consultation',
      es: 'Consulta de 1 Hora',
    },
    description: {
      en: 'One-on-one consultation to discuss your automation, AI integration, or development needs.',
      es: 'Consulta individual para discutir tus necesidades de automatizacion, integracion de IA o desarrollo.',
    },
    priceInCents: 15000, // $150
    features: {
      en: [
        '60-minute video call',
        'Project assessment',
        'Technical recommendations',
        'Follow-up summary email',
      ],
      es: [
        'Videollamada de 60 minutos',
        'Evaluacion del proyecto',
        'Recomendaciones tecnicas',
        'Correo de resumen de seguimiento',
      ],
    },
  },
  {
    id: 'consultation-half-day',
    name: {
      en: 'Half-Day Workshop',
      es: 'Taller de Medio Dia',
    },
    description: {
      en: 'In-depth workshop to analyze your systems and create a detailed implementation roadmap.',
      es: 'Taller profundo para analizar tus sistemas y crear una hoja de ruta de implementacion detallada.',
    },
    priceInCents: 50000, // $500
    features: {
      en: [
        '4-hour working session',
        'System architecture review',
        'Automation opportunity analysis',
        'Detailed action plan document',
        '30-day email support',
      ],
      es: [
        'Sesion de trabajo de 4 horas',
        'Revision de arquitectura del sistema',
        'Analisis de oportunidades de automatizacion',
        'Documento de plan de accion detallado',
        'Soporte por correo de 30 dias',
      ],
    },
    popular: true,
  },
  {
    id: 'consultation-full-day',
    name: {
      en: 'Full-Day Engagement',
      es: 'Compromiso de Dia Completo',
    },
    description: {
      en: 'Comprehensive full-day engagement for complex projects requiring deep technical analysis.',
      es: 'Compromiso integral de dia completo para proyectos complejos que requieren analisis tecnico profundo.',
    },
    priceInCents: 90000, // $900
    features: {
      en: [
        '8-hour dedicated session',
        'Complete system audit',
        'Proof of concept development',
        'Implementation documentation',
        '60-day email support',
        'Priority scheduling',
      ],
      es: [
        'Sesion dedicada de 8 horas',
        'Auditoria completa del sistema',
        'Desarrollo de prueba de concepto',
        'Documentacion de implementacion',
        'Soporte por correo de 60 dias',
        'Programacion prioritaria',
      ],
    },
  },
]

// Helper function to get product by ID with localized text
export function getLocalizedProduct(product: Product, language: Language) {
  return {
    id: product.id,
    name: product.name[language],
    description: product.description[language],
    priceInCents: product.priceInCents,
    features: product.features[language],
    popular: product.popular,
  }
}
