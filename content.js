/* ==========================================================================
   NativeEdge English — Editable Site Content (News, Companies & Testimonials)
   --------------------------------------------------------------------------
   HOW TO UPDATE:
   Edit the items below and run `./web/deploy.sh` to publish to the live site.
   Every text field supports both Spanish (`es`) and English (`en`).
   ========================================================================== */

window.NATIVEEDGE_CONTENT = {
  // Google Analytics 4 Measurement ID (served via Google Tag GTM-T3KMH47H in index.html)
  gaMeasurementId: 'G-P91BN7NH0C',

  // Docked 3-card "News, Promotions & Start Dates" bar at the bottom of Screen 1
  news: [
    {
      id: 'semestre-2027',
      accent: 'red',
      badge: { es: 'MARZO 2027', en: 'MARCH 2027' },
      title: {
        es: 'Inscripciones abiertas — Semestre 1',
        en: 'Semester 1 Enrollment Open'
      },
      summary: {
        es: 'Nuevos horarios 1:1 y grupos reducidos (A1–C1) online y en Montevideo.',
        en: 'New 1:1 slots & small groups (A1–C1), online and in Montevideo.'
      },
      cta: { es: 'Reservar cupo →', en: 'Reserve a spot →' },
      waMessage: {
        es: 'Hola Farren, vi que abrieron inscripciones para el Semestre 1 (Marzo 2027) y me gustaría consultar horarios.',
        en: 'Hi Farren, I saw Semester 1 (March 2027) enrollment is open and would love to check available schedules.'
      }
    },
    {
      id: 'promo-amigo',
      accent: 'blue',
      badge: { es: '25% OFF C/U', en: '25% OFF EACH' },
      title: {
        es: 'Promo Amigo (clases en dupla)',
        en: 'Bring-a-Friend Duo Promo'
      },
      summary: {
        es: 'Arrancando juntos del mismo nivel, acumulable con +10% OFF semestral.',
        en: 'Start together at the same level — stacks with +10% OFF semester plans.'
      },
      cta: { es: 'Consultar promo →', en: 'Ask about promo →' },
      waMessage: {
        es: 'Hola Farren, me interesa consultar por la Promo Amigo (25% OFF arrancando de a dos).',
        en: 'Hi Farren, I’d like to ask about the 25% OFF Bring-a-Friend duo promotion.'
      }
    },
    {
      id: 'beneficio-universitario',
      accent: 'slate',
      badge: { es: '10% + 10% OFF', en: '10% + 10% OFF' },
      title: {
        es: 'Beneficio Universitario y Semestral',
        en: 'University & Semester Benefit'
      },
      summary: {
        es: '10% estudiantes/graduados + 10% plan semestral en cuotas online.',
        en: '10% university discount + 10% full-semester plan in online installments.'
      },
      cta: { es: 'Ver beneficio →', en: 'Check details →' },
      waMessage: {
        es: 'Hola Farren, te consulto por los planes semestrales en cuotas y el beneficio universitario.',
        en: 'Hi Farren, I’d love details on the semester installment plans and university benefit.'
      }
    }
  ],

  // Partner organizations strip (official vector logos)
  companies: [
    {
      name: 'Digital Sense',
      logo: './assets/logo-digitalsense.svg',
      url: 'https://www.digitalsense.ai/',
      height: 38
    },
    {
      name: 'Pento AI',
      logo: './assets/logo-pento.svg',
      url: 'https://www.pento.ai/',
      height: 29
    },
    {
      name: 'ADFI — Facultad de Ingeniería (UdelaR)',
      logo: './assets/logo-adfi.svg',
      url: 'https://www.fing.edu.uy/es/adfi',
      height: 52
    }
  ],

  // Auto-rotating "What They Say About Us" spotlight quotes (rotates every 6s)
  testimonials: [
    {
      initials: 'TL',
      tag: { es: 'Equipos de Software & IA', en: 'Software & AI Teams' },
      quote: {
        es: 'Las clases cambiaron por completo cómo damos los sprint updates con clientes de Estados Unidos. Trabajar pronunciación, ritmo y preguntas en vivo nos dio muchísima seguridad.',
        en: 'The sessions completely transformed how we deliver sprint updates to US clients. Practicing pronunciation, pacing, and live Q&A gave our engineering team real confidence.'
      },
      author: { es: 'Tech Lead / Software Engineer', en: 'Tech Lead / Software Engineer' },
      role: { es: 'Programa In-Company · Montevideo', en: 'In-Company Program · Montevideo' }
    },
    {
      initials: 'PM',
      tag: { es: 'Coaching 1:1 & Entrevistas', en: '1:1 Interview Coaching' },
      quote: {
        es: 'El enfoque de Farren en presencia vocal y entrevistas reales marca una diferencia enorme. Pasé de traducir mentalmente con nervios a explicar proyectos complejos con claridad y naturalidad.',
        en: 'Farren’s background in recruiting and vocal coaching makes a huge difference. I went from translating anxiously in my head to explaining complex projects naturally in interviews.'
      },
      author: { es: 'Project Manager', en: 'Project Manager' },
      role: { es: 'Coaching Individual · Online', en: '1:1 Coaching · Online' }
    },
    {
      initials: 'DR',
      tag: { es: 'Conversación & Investigación', en: 'Academic & Research Fluency' },
      quote: {
        es: 'Cada clase está diseñada a medida con temas actuales y vocabulario que realmente usamos en docencia y congresos. El ambiente es cálido, dinámico y hablás desde el primer minuto.',
        en: 'Every lesson is custom-built around real topics and vocabulary we actually use in teaching and conferences. The atmosphere is warm, dynamic, and you speak from minute one.'
      },
      author: { es: 'Docente e Investigador/a Universitario/a', en: 'University Researcher & Educator' },
      role: { es: 'Grupo Reducido Avanzado · Montevideo', en: 'Small Advanced Group · Montevideo' }
    }
  ]
};
