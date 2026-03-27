export type Language = "en" | "es"

export const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      services: "Services",
      recommendations: "Recommendations",
      contact: "Contact",
    },
    // Chat Assistant
    chat: {
      title: "AI Assistant",
      subtitle: "Ask me anything about my work and services",
      placeholder: "Ask about my experience, skills, or services...",
      send: "Send",
      thinking: "Thinking...",
      greeting: "Hello! I'm Esteban's AI assistant. I can help you learn about his experience in automation, robotics, and software development. How can I assist you today?",
      suggestedQuestions: [
        "What automation services do you offer?",
        "Tell me about your experience at Deloitte",
        "What technologies do you specialize in?",
        "How can I schedule a consultation?",
      ],
    },
    // Meeting Scheduler
    scheduler: {
      title: "Schedule a Meeting",
      subtitle: "Let AI help you find the perfect time",
      selectDate: "Select a date",
      selectTime: "Select a time",
      yourName: "Your name",
      yourEmail: "Your email",
      meetingTopic: "What would you like to discuss?",
      topicPlaceholder: "Brief description of your project or question...",
      duration: "Duration",
      minutes: "minutes",
      book: "Book Meeting",
      booking: "Booking...",
      booked: "Meeting Booked!",
      confirmation: "You will receive a confirmation email shortly.",
      availableSlots: "Available time slots",
      noSlots: "No available slots for this date",
      suggestTime: "Let AI suggest a time",
    },
    // Common
    common: {
      loading: "Loading...",
      error: "Something went wrong",
      close: "Close",
      cancel: "Cancel",
      confirm: "Confirm",
      language: "Language",
    },
  },
  es: {
    // Navigation
    nav: {
      home: "Inicio",
      about: "Acerca",
      projects: "Proyectos",
      services: "Servicios",
      recommendations: "Recomendaciones",
      contact: "Contacto",
    },
    // Chat Assistant
    chat: {
      title: "Asistente IA",
      subtitle: "Preguntame sobre mi trabajo y servicios",
      placeholder: "Pregunta sobre mi experiencia, habilidades o servicios...",
      send: "Enviar",
      thinking: "Pensando...",
      greeting: "Hola! Soy el asistente IA de Esteban. Puedo ayudarte a conocer su experiencia en automatizacion, robotica y desarrollo de software. Como puedo ayudarte hoy?",
      suggestedQuestions: [
        "Que servicios de automatizacion ofreces?",
        "Cuentame sobre tu experiencia en Deloitte",
        "En que tecnologias te especializas?",
        "Como puedo agendar una consulta?",
      ],
    },
    // Meeting Scheduler
    scheduler: {
      title: "Agendar una Reunion",
      subtitle: "Deja que la IA te ayude a encontrar el momento perfecto",
      selectDate: "Selecciona una fecha",
      selectTime: "Selecciona una hora",
      yourName: "Tu nombre",
      yourEmail: "Tu correo electronico",
      meetingTopic: "Que te gustaria discutir?",
      topicPlaceholder: "Breve descripcion de tu proyecto o pregunta...",
      duration: "Duracion",
      minutes: "minutos",
      book: "Agendar Reunion",
      booking: "Agendando...",
      booked: "Reunion Agendada!",
      confirmation: "Recibiras un correo de confirmacion pronto.",
      availableSlots: "Horarios disponibles",
      noSlots: "No hay horarios disponibles para esta fecha",
      suggestTime: "Deja que la IA sugiera un horario",
    },
    // Common
    common: {
      loading: "Cargando...",
      error: "Algo salio mal",
      close: "Cerrar",
      cancel: "Cancelar",
      confirm: "Confirmar",
      language: "Idioma",
    },
  },
} as const

export type TranslationKey = keyof typeof translations.en
