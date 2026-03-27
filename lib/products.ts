export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  features: string[]
  popular?: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: 'consultation-1hr',
    name: '1-Hour Consultation',
    description: 'One-on-one consultation to discuss your automation, AI integration, or development needs.',
    priceInCents: 15000, // $150
    features: [
      '60-minute video call',
      'Project assessment',
      'Technical recommendations',
      'Follow-up summary email',
    ],
  },
  {
    id: 'consultation-half-day',
    name: 'Half-Day Workshop',
    description: 'In-depth workshop to analyze your systems and create a detailed implementation roadmap.',
    priceInCents: 50000, // $500
    features: [
      '4-hour working session',
      'System architecture review',
      'Automation opportunity analysis',
      'Detailed action plan document',
      '30-day email support',
    ],
    popular: true,
  },
  {
    id: 'consultation-full-day',
    name: 'Full-Day Engagement',
    description: 'Comprehensive full-day engagement for complex projects requiring deep technical analysis.',
    priceInCents: 90000, // $900
    features: [
      '8-hour dedicated session',
      'Complete system audit',
      'Proof of concept development',
      'Implementation documentation',
      '60-day email support',
      'Priority scheduling',
    ],
  },
]
