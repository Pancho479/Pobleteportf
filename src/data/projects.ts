export type ProjectStatus = 'Activo' | 'En uso interno' | 'Publicado' | 'En desarrollo';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  roman: string;
  title: string;
  category: string;
  tech: string;
  status: ProjectStatus;
  year: string;
  role: string;
  summary: string;
  details: string;
  privacyNote?: string;
  tiltClass: string;
  images: ProjectImage[];
}

export const PROJECTS: Project[] = [
  {
    id: 'veltro',
    roman: 'i.',
    title: 'Veltro',
    category: 'Identidad visual, front-end y automatizaciones',
    tech: 'React · Tailwind · Supabase · n8n · Make',
    status: 'Activo',
    year: '2025 — Actualidad',
    role: 'Cofundador — Identidad visual y contenidos digitales',
    summary:
      'Estudio de soluciones digitales enfocado en identidades editoriales claras, experiencias web reactivas y flujos automatizados.',
    details:
      'Desarrollo de identidad visual, piezas gráficas y presentaciones digitales adaptadas a distintos públicos. Estructuración de mensajes, dirección de arte web y coordinación de entregas para sostener coherencia visual y técnica.',
    tiltClass: '-rotate-[0.8deg]',
    images: [
      {
        src: '/assets/aistudio/Veltro_417c0da3.jpg',
        alt: 'Portada web de Veltro con el titular Arquitectura Estratégica sobre fondo oscuro editorial',
        caption: 'Portada principal — Arquitectura Estratégica'
      },
      {
        src: '/assets/aistudio/Veltro_2_ecbc29be.jpg',
        alt: 'Sección editorial Sobre Nosotros de Veltro combinando fotografía monocromática y tipografía serif',
        caption: 'Sección institucional — Estrategia y ejecución'
      },
      {
        src: '/assets/aistudio/Veltro_3_bcfeee1b.jpg',
        alt: 'Cierre de página de Veltro con bloque de contacto y llamada a la acción',
        caption: 'Bloque de cierre y llamada a la acción'
      }
    ]
  },
  {
    id: 'plataforma-rrii',
    roman: 'ii.',
    title: 'Plataforma RRII',
    category: 'Plataforma académica e informativa',
    tech: 'UI/UX · Arquitectura de información · Contenido',
    status: 'En uso interno',
    year: '2026',
    role: 'Diseño UI/UX y arquitectura de contenido',
    summary:
      'Entorno digital para organizar y divulgar la propuesta de la Licenciatura en Relaciones Internacionales (UCCuyo), priorizando claridad y resguardo institucional.',
    details:
      'Ordenamiento del plan de estudios de cuatro años, perfil del graduado y campo laboral en una interfaz limpia y navegable. Desarrollado para uso interno y divulgación académica, respetando criterios de privacidad.',
    privacyNote:
      'En uso interno — Desarrollo académico. Las capturas expuestas fueron seleccionadas sin datos personales de alumnos, credenciales ni accesos privados.',
    tiltClass: 'rotate-[0.9deg]',
    images: [
      {
        src: '/assets/aistudio/Uccuyo_91a92e7b.jpg',
        alt: 'Portada del sitio de Relaciones Internacionales de UCCuyo con el titular Lidera el Futuro Global',
        caption: 'Portada académica — Relaciones Internacionales UCCuyo'
      },
      {
        src: '/assets/aistudio/Uccuyo_2_1e10f6c6.jpg',
        alt: 'Sección Perfil Profesional y Campo Laboral de la carrera de Relaciones Internacionales',
        caption: 'Perfil del graduado y salidas laborales'
      },
      {
        src: '/assets/aistudio/Uccuyoo_b7e49b26.jpg',
        alt: 'Grilla curricular de cuatro años de la Licenciatura en Relaciones Internacionales',
        caption: 'Estructura del plan de estudios (1.º a 4.º año)'
      }
    ]
  },
  {
    id: 'trivia-feria',
    roman: 'iii.',
    title: 'Trivia Feria Educativa',
    category: 'Experiencia interactiva',
    tech: 'React · Tailwind CSS · Gamificación rápida',
    status: 'Publicado',
    year: '2026',
    role: 'Diseño de dinámica y representación institucional',
    summary:
      'Dinámica interactiva con ruleta temática creada para el stand de Relaciones Internacionales (UCCuyo) en la Feria Educativa de San Juan.',
    details:
      'Pensada para captar la atención de estudiantes secundarios y futuros ingresantes en pocos segundos, traduciendo conceptos de diplomacia, historia, economía y geopolítica a partidas ágiles con acceso por QR.',
    tiltClass: '-rotate-[0.6deg]',
    images: [
      {
        src: '/assets/aistudio/Juego_1_73d4a1ba.jpg',
        alt: 'Pantalla principal de la trivia con ruleta de categorías y código QR de acceso',
        caption: 'Ruleta interactiva por categorías con QR'
      },
      {
        src: '/assets/aistudio/Juego_2_8c4ef1dc.jpg',
        alt: 'Pantalla de pregunta de la categoría Diplomacia con cuatro opciones de respuesta',
        caption: 'Interfaz de pregunta — Categoría Diplomacia'
      },
      {
        src: '/assets/aistudio/Juego_3_e20100c4.jpg',
        alt: 'Pantalla de cierre de ronda con botón para volver a girar la ruleta',
        caption: 'Estado de cierre y reinicio rápido en stand'
      }
    ]
  },
  {
    id: 'placet',
    roman: 'iv.',
    title: 'P.L.A.C.E.T.',
    category: 'Estudios transnacionales y contenido educativo',
    tech: 'Investigación · Diseño editorial · TIC',
    status: 'En desarrollo',
    year: '2026',
    role: 'Investigación, curaduría visual y edición digital',
    summary:
      'Iniciativa de estudios transnacionales y divulgación académica que cruza relaciones internacionales, ciencias sociales y herramientas digitales.',
    details:
      'Actualmente en etapa de estructuración editorial y definición de formatos visuales para acercar análisis internacional, lecturas comentadas y recursos educativos a audiencias jóvenes.',
    tiltClass: 'rotate-[0.7deg]',
    images: []
  }
];

export const MARQUEE_ITEMS: Array<{ label: string; italic?: boolean }> = [
  { label: 'Canva' },
  { label: 'React', italic: true },
  { label: 'Tailwind CSS' },
  { label: 'Framer Motion', italic: true },
  { label: 'Supabase' },
  { label: 'n8n', italic: true },
  { label: 'Make' },
  { label: 'Google AI Studio', italic: true },
  { label: 'Figma' }
];

export const CV_URL =
  '/assets/aistudio/Curr_culum_Vitae_-_Francisco_Poblete__Community_Management__Marketing_y_Redes__d2ccb9fd.pdf';

export const CONTACT = {
  name: 'Francisco Poblete',
  location: 'San Juan, Argentina',
  email: 'franciscopb911@gmail.com',
  phoneDisplay: '+54 9 264 317-9823',
  whatsappUrl: 'https://wa.me/5492643179823',
  linkedinUrl: 'https://www.linkedin.com/in/poblete-francisco'
};

export const EXPERIENCE = [
  {
    period: 'Actualidad',
    role: 'Cofundador — Identidad visual y contenidos',
    place: 'Veltro, Estudio de Soluciones Digitales'
  },
  {
    period: '2026',
    role: 'Representante institucional y dinamización',
    place: 'Feria Educativa de San Juan · UCCuyo'
  },
  {
    period: '2026',
    role: 'Orador parlamentario (Octavos de Final)',
    place: 'Youth Diplomats UBA & CCUMM'
  },
  {
    period: 'En curso',
    role: 'Lic. en Relaciones Internacionales (2.º año)',
    place: 'Universidad Católica de Cuyo'
  },
  {
    period: 'Egresado',
    role: 'Ciencias Sociales y TIC',
    place: 'Escuela de Comercio Libertador General San Martín (ECLGSM)'
  }
];

export const LANGUAGES = 'Español (Nativo) · Inglés (Fluido) · Francés (Intermedio)';
