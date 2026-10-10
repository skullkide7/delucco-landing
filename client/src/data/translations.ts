// Diccionario de textos del sitio en español e inglés. `useT()` (en
// LanguageContext-adjacent hook, ver hooks/useT.ts) devuelve el objeto que
// corresponde al idioma activo — los componentes solo leen `t.algo.campo`,
// nunca el string crudo en español, para que agregar inglés no implique
// duplicar JSX en cada componente.

export const translations = {
  es: {
    header: {
      nav: [
        ["Servicios", "/#servicios"],
        ["Nosotros", "/#nosotros"],
        ["Misión / visión", "/#mision-vision"],
        ["Contacto", "/#contacto"],
      ] as [string, string][],
      logoAria: "Delucco, inicio",
      navAria: "Navegación principal",
      mobileNavAria: "Menú móvil",
      accesoClientes: "Acceso clientes",
      abrirMenu: "Abrir menú",
      cerrarMenu: "Cerrar menú",
      redes: "Redes",
    },
    footer: {
      tagline: "Consultoría · Auditoría · Finanzas",
    },
    indicadores: {
      aria: "Indicadores económicos del día",
      fuente: "Fuente: mindicador.cl",
      uf: "UF",
      dolar: "Dólar",
      euro: "Euro",
      idioma: "Idioma",
    },
    whatsappAria: "Contactar por WhatsApp",
    hero: {
      title: "Las cuentas claras abren nuevas posibilidades.",
      subtitle:
        "Hacemos contabilidad y finanzas con una mirada práctica. Sumamos asesoría legal, programación de aplicaciones y automatización con Inteligencia Artificial para que tu empresa opere mejor, decida con información y avance con más claridad.",
      loginAria: "Iniciar sesión en el portal de clientes",
      badge: "Delucco / 2026",
      aiCard: "Inteligencia artificial aplicada a las finanzas de tu negocio.",
      agenda: "Agenda una consulta",
      explorar: "Explorar servicios",
      chart: {
        aria: "Gráfico ficticio de evolución mensual de rentabilidad y ventas",
        title: "Evolución de rentabilidad / ventas",
        year: "2026",
        months: ["Ene", "Mar", "May", "Jul", "Sep", "Nov"],
      },
    },
    principles: [
      ["01", "Criterio", "Traducimos números complejos en decisiones concretas."],
      ["02", "Cercanía", "Un equipo disponible, que entiende el contexto de tu negocio."],
      ["03", "Proyección", "Ordenamos el presente para construir lo que sigue."],
    ] as [string, string, string][],
    servicios: {
      label: "01 / Lo que hacemos",
      title: "Somos tus aliados en el mercado",
      subtitle:
        "Desde la operación diaria hasta la innovación, combinamos contabilidad, finanzas, asesoría legal y tecnología para que tu empresa encuentre respuestas claras y avance con confianza.",
      conversemos: "Conversemos",
    },
    nosotros: {
      label: "02 / Equipo",
      subtitle: "Personas y tecnología para acompañar cada decisión.",
      imgAlt: "Equipo de profesionales de Delucco",
      badge: "Contadores, auditores, abogados senior y programadores.",
      title: "Un equipo que entiende tus números y tu próximo paso.",
      p1:
        "Nuestro equipo lidera, administra, planifica y supervisa de manera eficiente los procesos contables y financieros de nuestros clientes. Sumamos experiencia profesional y capacidades tecnológicas para convertir cada dato en una decisión.",
      p2:
        "Trabajamos contigo para dar contexto a la información, anticipar escenarios y construir una gestión más ordenada, simple y preparada para el crecimiento.",
    },
    misionVision: {
      label: "03 / Misión / visión",
      title: "Más tiempo para hacer crecer tu empresa.",
      subtitle:
        "Expertos que ordenan la administración para que puedas concentrarte en el corazón de tu negocio.",
      cards: [
        { label: "Partner integral", description: "Un mismo equipo para ordenar, analizar y proyectar." },
        {
          label: "Servicios integrados",
          description: "Una oferta compacta para resolver desde la operación hasta la innovación.",
        },
        {
          label: "Empresas confían en nosotros",
          description: "Acompañamos a empresas y pymes con soluciones claras y cercanas.",
        },
      ],
      mision: {
        label: "Misión",
        text: "Liberar a las empresas del gasto de tiempo destinado a mantener funciones administrativas.",
        p: "A través de nosotros como tu socio de negocios, queremos que puedas concentrarte solo en el crecimiento de tu empresa.",
      },
      vision: {
        label: "Visión",
        text: "Democratizar el acceso a la información financiera construida por expertos.",
        p:
          "Permitir a las empresas del mundo concentrarse en el corazón de su negocio: la operación y la venta de sus productos y servicios, recibiendo un servicio excepcional a manos de expertos en finanzas y administración.",
      },
    },
    contacto: {
      label: "04 / Formulario de contacto",
      title: "Conversemos sobre lo que tu empresa necesita.",
      subtitle: "Cuéntanos brevemente tu desafío y te contactaremos para orientarte.",
    },
    cta: {
      label: "Hablemos",
      title: "Tu próximo avance empieza con una conversación.",
      privacidad: "Políticas de privacidad",
      terminos: "Términos y condiciones",
      trabajaConNosotros: "Trabaja con nosotros",
      trabajaSubject: "Trabaja%20con%20nosotros",
      siguenos: "Síguenos para conocer más",
      redesAria: "Redes sociales",
    },
    contactForm: {
      nombre: "Nombre y apellido",
      nombrePlaceholder: "Tu nombre",
      empresa: "Empresa",
      empresaPlaceholder: "Nombre de tu empresa",
      correo: "Correo electrónico",
      correoPlaceholder: "correo@empresa.cl",
      telefono: "Teléfono",
      telefonoPlaceholder: "+56 9",
      servicio: "Servicio de interés",
      servicioPlaceholder: "Selecciona una opción",
      mensaje: "Mensaje",
      mensajePlaceholder: "¿En qué podemos ayudarte?",
      enviando: "Enviando…",
      enviar: "Enviar consulta",
      exitoTitulo: "Tu mensaje llegó a nuestro equipo.",
      exitoTexto: (correo: string) => `Te contactaremos a la brevedad a ${correo}.`,
      errorTimeout:
        "Esto está tardando más de lo normal, pero tu mensaje puede llegar igual en unos segundos más.",
      errorGenerico: "No se pudo enviar el mensaje.",
      errorCatch:
        "No se pudo enviar el mensaje. Intenta de nuevo o escríbenos directo a contacto@delucco.cl.",
    },
    formPage: {
      label: "Formulario de contacto",
      title: "Conversemos sobre lo que tu empresa necesita.",
      subtitle: "Cuéntanos brevemente tu desafío y te contactaremos para orientarte.",
    },
  },
  en: {
    header: {
      nav: [
        ["Services", "/#servicios"],
        ["About us", "/#nosotros"],
        ["Mission / vision", "/#mision-vision"],
        ["Contact", "/#contacto"],
      ] as [string, string][],
      logoAria: "Delucco, home",
      navAria: "Main navigation",
      mobileNavAria: "Mobile menu",
      accesoClientes: "Client login",
      abrirMenu: "Open menu",
      cerrarMenu: "Close menu",
      redes: "Follow us",
    },
    footer: {
      tagline: "Consulting · Auditing · Finance",
    },
    indicadores: {
      aria: "Daily economic indicators",
      fuente: "Source: mindicador.cl",
      uf: "UF",
      dolar: "Dollar",
      euro: "Euro",
      idioma: "Language",
    },
    whatsappAria: "Contact us on WhatsApp",
    hero: {
      title: "Clear accounts open new possibilities.",
      subtitle:
        "We handle accounting and finance with a practical approach. We add legal advice, custom software development, and AI-driven automation so your company can operate better, make informed decisions, and move forward with more clarity.",
      loginAria: "Log in to the client portal",
      badge: "Delucco / 2026",
      aiCard: "Artificial intelligence applied to your business finances.",
      agenda: "Schedule a consultation",
      explorar: "Explore services",
      chart: {
        aria: "Illustrative chart of monthly profitability and sales trends",
        title: "Profitability / sales trend",
        year: "2026",
        months: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"],
      },
    },
    principles: [
      ["01", "Judgment", "We translate complex numbers into concrete decisions."],
      ["02", "Closeness", "An available team that understands your business context."],
      ["03", "Projection", "We organize the present to build what comes next."],
    ] as [string, string, string][],
    servicios: {
      label: "01 / What we do",
      title: "We are your allies in the market",
      subtitle:
        "From daily operations to innovation, we combine accounting, finance, legal advice and technology so your company finds clear answers and moves forward with confidence.",
      conversemos: "Let's talk",
    },
    nosotros: {
      label: "02 / Team",
      subtitle: "People and technology to support every decision.",
      imgAlt: "Delucco team of professionals",
      badge: "Accountants, auditors, senior lawyers and developers.",
      title: "A team that understands your numbers and your next step.",
      p1:
        "Our team efficiently leads, manages, plans and oversees our clients' accounting and financial processes. We combine professional experience with technology to turn every piece of data into a decision.",
      p2:
        "We work with you to put information in context, anticipate scenarios, and build a management style that's more organized, simpler, and ready for growth.",
    },
    misionVision: {
      label: "03 / Mission / vision",
      title: "More time to grow your company.",
      subtitle:
        "Experts who organize your administration so you can focus on the core of your business.",
      cards: [
        { label: "Integral partner", description: "One single team to organize, analyze and project." },
        {
          label: "Integrated services",
          description: "A compact offering covering everything from operations to innovation.",
        },
        {
          label: "Companies trust us",
          description: "We support companies and SMEs with clear, close solutions.",
        },
      ],
      mision: {
        label: "Mission",
        text: "Freeing companies from the time spent maintaining administrative functions.",
        p: "As your business partner, we want you to be able to focus solely on growing your company.",
      },
      vision: {
        label: "Vision",
        text: "Democratizing access to financial information built by experts.",
        p:
          "Allowing companies everywhere to focus on the core of their business — operating and selling their products and services — while receiving exceptional service from finance and administration experts.",
      },
    },
    contacto: {
      label: "04 / Contact form",
      title: "Let's talk about what your company needs.",
      subtitle: "Tell us briefly about your challenge and we'll reach out to guide you.",
    },
    cta: {
      label: "Let's talk",
      title: "Your next step forward starts with a conversation.",
      privacidad: "Privacy policy",
      terminos: "Terms and conditions",
      trabajaConNosotros: "Work with us",
      trabajaSubject: "Work%20with%20us",
      siguenos: "Follow us to learn more",
      redesAria: "Social media",
    },
    contactForm: {
      nombre: "Full name",
      nombrePlaceholder: "Your name",
      empresa: "Company",
      empresaPlaceholder: "Your company's name",
      correo: "Email",
      correoPlaceholder: "email@company.com",
      telefono: "Phone",
      telefonoPlaceholder: "+56 9",
      servicio: "Service of interest",
      servicioPlaceholder: "Select an option",
      mensaje: "Message",
      mensajePlaceholder: "How can we help you?",
      enviando: "Sending…",
      enviar: "Send inquiry",
      exitoTitulo: "Your message has reached our team.",
      exitoTexto: (correo: string) => `We'll contact you shortly at ${correo}.`,
      errorTimeout:
        "This is taking longer than usual, but your message may still arrive in a few more seconds.",
      errorGenerico: "We couldn't send your message.",
      errorCatch:
        "We couldn't send your message. Please try again or email us directly at contacto@delucco.cl.",
    },
    formPage: {
      label: "Contact form",
      title: "Let's talk about what your company needs.",
      subtitle: "Tell us briefly about your challenge and we'll reach out to guide you.",
    },
  },
};

export type Translations = typeof translations.es;
