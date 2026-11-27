// Datos ficticios realistas para el prototipo visual de ConectaFP
// Basado en los perfiles y propuesta de valor de ConectaFP_descripcion.md

const PROTOTYPE_DATA = {
  personas: {
    alumno: {
      id: "alumno",
      label: "Alumno",
      name: "Laura Gómez",
      roleTitle: "Estudiante de 2º CFGS · DAW",
      organization: "IES Valle del Sol",
      avatar: "assets/avatar-laura.jpg",
      email: "laura.gomez@iesvalledelsol.es",
      phone: "+34 612 348 910",
      location: "Sevilla · Andalucía",
      age: 21,
      availability: "Jornada completa (mañanas) · Inicio Marzo",
      headline: "Desarrolladora Web Junior en formación | HTML5, CSS3, JavaScript, Python & SQL",
      bio: "Estudiante apasionada por el desarrollo de interfaces limpias y aplicaciones web funcionales. Me motiva aprender en entornos reales junto a equipos técnicos donde aportar energía, capacidad de análisis y ganas de crecer profesionalmente.",
      generalDesc: "Cuento con formación práctica en proyectos de clase mediante metodologías ágiles, control de versiones con Git y diseño responsivo. Busco realizar mis prácticas FFEOE en una empresa tecnológica innovadora para consolidar mis competencias técnicas y aportar valor desde la primera semana.",
      cvFile: "CV_Laura_Gomez_DAW_2026.pdf",
      cvUpdated: "Actualizado hace 3 días",
      skills: ["JavaScript (ES6+)", "Python", "HTML5 & CSS3", "React / SPA", "SQL & PostgreSQL", "Git / GitHub", "Figma básico", "Trabajo en equipo"],
      languages: ["Español (Nativo)", "Inglés (B2 · Cambridge)"],
      projects: [
        {
          name: "Gestor de Incidencias FP",
          stack: "Python + Flask + SQLite",
          desc: "Aplicación web interna para registrar incidencias de aula con panel de seguimiento."
        },
        {
          name: "Portal de Eventos Escolares",
          stack: "JavaScript + CSS Grid",
          desc: "Interfaz responsive con buscador en vivo y filtros por departamento."
        }
      ]
    },
    empresa: {
      id: "empresa",
      label: "Empresa",
      name: "José Antonio Morales",
      roleTitle: "Responsable de Selección y Talento",
      organization: "NubeSur Tech Solutions S.L.",
      avatar: "assets/avatar-jose.jpg",
      email: "jmorales@nubesurtech.es",
      location: "Parque Tecnológico Cartuja, Sevilla",
      companyProfile: {
        name: "NubeSur Tech Solutions S.L.",
        initials: "NS",
        verified: true,
        bannerImage: "assets/company-tech.jpg",
        secondaryImage: "assets/company-cloud.jpg",
        sector: "Desarrollo de Software, Cloud & Automatización Python",
        size: "48 empleados · Pyme tecnológica en expansión",
        founded: "2018",
        website: "www.nubesurtech.es",
        tutorEmpresa: "José Antonio Morales · Dpto. Personas y Talento",
        description: "En NubeSur Tech Solutions desarrollamos plataformas SaaS a medida, automatizaciones en Python e integraciones cloud para pymes industriales y comercios de toda España. Creemos firmemente en la Formación Profesional como cantera real de talento técnico y acompañamos a cada estudiante con mentoría estructurada desde el día uno.",
        workFields: [
          "Desarrollo Web Full-Stack (JS / React)",
          "Automatización y Backend con Python",
          "Arquitectura Cloud y DevOps",
          "UX/UI y Producto Digital",
          "Soporte y Ciberseguridad Pyme"
        ],
        stats: [
          { label: "Alumnos FP acogidos", value: "18" },
          { label: "Tasa de contratación", value: "72%" },
          { label: "Valoración centros", value: "4.9 / 5" }
        ]
      }
    },
    profesor: {
      id: "profesor",
      label: "Instituto / Profesor",
      name: "Elena Navarro",
      roleTitle: "Coordinadora de Prácticas FFEOE",
      organization: "IES Valle del Sol · Centro Integrado FP",
      avatar: "assets/avatar-tutor.svg",
      email: "enavarro.ffeoe@iesvalledelsol.es",
      location: "Sevilla · Departamento de Informática y Empresa",
      centerInfo: {
        name: "IES Valle del Sol",
        code: "41009812",
        cycles: ["DAW", "DAM", "ASIR", "Administración y Finanzas", "Marketing y Publicidad"]
      }
    }
  },

  offers: [
    {
      id: 1,
      title: "Desarrollador/a Web Frontend & Python",
      company: "NubeSur Tech Solutions",
      companyInitials: "NS",
      city: "Sevilla (Híbrido)",
      cycle: "DAW",
      modality: "Híbrido",
      hours: 400,
      image: "assets/company-tech.jpg",
      verified: true,
      tutor: "José Antonio Morales",
      description: "Participa en el desarrollo de interfaces SPA modernas y scripts de automatización en Python junto a nuestro equipo senior con mentoría semanal.",
      tags: ["JavaScript", "Python", "CSS3", "Git"],
      schedule: "Lunes a Viernes · 09:00 - 15:00",
      benefits: "Mentor técnico asignado, posibilidad de contratación junior y certificado de competencias."
    },
    {
      id: 2,
      title: "Técnico/a Junior de Cloud y Ciberseguridad",
      company: "CiberEscudo Cloud S.L.",
      companyInitials: "CE",
      city: "Madrid / Remoto",
      cycle: "ASIR",
      modality: "Híbrido",
      hours: 380,
      image: "assets/company-cloud.jpg",
      verified: true,
      tutor: "Marta Domínguez",
      description: "Monitorización de redes corporativas, gestión de copias de seguridad en la nube, hardening de servidores Linux y soporte a incidencias.",
      tags: ["Linux", "Redes", "Cloud", "Seguridad"],
      schedule: "Lunes a Viernes · 08:30 - 14:30",
      benefits: "Formación en certificaciones cloud y acceso a laboratorio real de ciberseguridad."
    },
    {
      id: 3,
      title: "Diseñador/a UX/UI y Maquetación Digital",
      company: "PixelVanguard Estudio",
      companyInitials: "PV",
      city: "Málaga",
      cycle: "Marketing",
      modality: "Presencial",
      hours: 400,
      image: "assets/company-design.jpg",
      verified: true,
      tutor: "Clara Jiménez",
      description: "Diseño de prototipos en Figma, maquetación responsive HTML/CSS y apoyo en campañas digitales para marcas locales y startups.",
      tags: ["Figma", "HTML/CSS", "SEO", "Branding"],
      schedule: "Lunes a Viernes · 09:30 - 15:30",
      benefits: "Portfolio real publicado, equipo multidisciplinar y bolsa de empleo activa."
    },
    {
      id: 4,
      title: "Técnico/a de Automatización e Industria 4.0",
      company: "Mecatrónica Sur Iberia",
      companyInitials: "MS",
      city: "Valencia",
      cycle: "Robótica",
      modality: "Presencial",
      hours: 400,
      image: "assets/company-industry.jpg",
      verified: true,
      tutor: "Raúl Paredes",
      description: "Apoyo en programación de PLCs, diagnóstico de sensores en planta y mantenimiento preventivo digitalizado mediante tablets industriales.",
      tags: ["PLC", "Automatización", "IoT", "Diagnóstico"],
      schedule: "Lunes a Viernes · 08:00 - 14:00",
      benefits: "Ayuda al transporte incluida y formación en robótica colaborativa."
    },
    {
      id: 5,
      title: "Asistente de Gestión Administrativa y Contable",
      company: "Consultoría Ágora Gestión",
      companyInitials: "AG",
      city: "Sevilla",
      cycle: "Administración",
      modality: "Presencial",
      hours: 370,
      image: "assets/company-finance.jpg",
      verified: true,
      tutor: "Beatriz Lozano",
      description: "Gestión documental de clientes, facturación electrónica, conciliación bancaria en ERP y apoyo en trámites laborales y fiscales.",
      tags: ["ERP Contable", "Excel", "Fiscalidad", "Facturación"],
      schedule: "Lunes a Viernes · 09:00 - 14:30",
      benefits: "Tutorización directa por dirección financiera y convenio ágil FFEOE."
    },
    {
      id: 6,
      title: "Desarrollador/a Backend E-Commerce & Datos",
      company: "LogiCart Digital Hub",
      companyInitials: "LC",
      city: "Barcelona (Híbrido)",
      cycle: "DAM",
      modality: "Híbrido",
      hours: 400,
      image: "assets/company-ecom.jpg",
      verified: true,
      tutor: "Sergio Vela",
      description: "Integración de APIs de logística, optimización de bases de datos SQL y desarrollo de paneles internos para seguimiento de pedidos.",
      tags: ["APIs REST", "SQL", "Python", "Docker"],
      schedule: "Lunes a Viernes · 09:00 - 15:00",
      benefits: "Equipo joven, onboarding estructurado y plan de carrera tras finalizar la FP."
    }
  ],

  studentApplications: [
    {
      id: "app-1",
      offerId: 1,
      title: "Desarrollador/a Web Frontend & Python",
      company: "NubeSur Tech Solutions",
      city: "Sevilla (Híbrido)",
      hours: 400,
      image: "assets/company-tech.jpg",
      appliedDate: "14 Nov 2026",
      stepIndex: 3, // 1: Enviada, 2: En revisión, 3: Entrevista, 4: Seleccionado
      statusLabel: "Entrevista programada",
      statusClass: "status-interview",
      note: "Entrevista técnica breve confirmada con José Antonio Morales el 02 Dic a las 11:00 h (Presencial / Videollamada)."
    },
    {
      id: "app-2",
      offerId: 3,
      title: "Diseñador/a UX/UI y Maquetación Digital",
      company: "PixelVanguard Estudio",
      city: "Málaga",
      hours: 400,
      image: "assets/company-design.jpg",
      appliedDate: "05 Nov 2026",
      stepIndex: 4,
      statusLabel: "Seleccionado · Convenio FFEOE listo",
      statusClass: "status-selected",
      note: "¡Enhorabuena! La empresa te ha seleccionado. Tu centro IES Valle del Sol ya ha generado el acuerdo FFEOE para revisión."
    },
    {
      id: "app-3",
      offerId: 2,
      title: "Técnico/a Junior de Cloud y Ciberseguridad",
      company: "CiberEscudo Cloud S.L.",
      city: "Madrid / Remoto",
      hours: 380,
      image: "assets/company-cloud.jpg",
      appliedDate: "19 Nov 2026",
      stepIndex: 2,
      statusLabel: "En revisión por RR.HH.",
      statusClass: "status-review",
      note: "Tu CV y expediente de competencias han sido vistos por el responsable técnico."
    },
    {
      id: "app-4",
      offerId: 6,
      title: "Desarrollador/a Backend E-Commerce & Datos",
      company: "LogiCart Digital Hub",
      city: "Barcelona (Híbrido)",
      hours: 400,
      image: "assets/company-ecom.jpg",
      appliedDate: "25 Nov 2026",
      stepIndex: 1,
      statusLabel: "Candidatura enviada",
      statusClass: "status-sent",
      note: "Solicitud registrada correctamente. Plazo estimado de respuesta: 5 días laborables."
    }
  ],

  events: [
    {
      id: "ev-1",
      title: "Open Day NubeSur: Tu primera semana en desarrollo real",
      organizer: "NubeSur Tech Solutions",
      dateBadge: "10 DIC · 17:00h",
      location: "Parque Tecnológico Cartuja, Sevilla",
      spots: "14 plazas disponibles",
      image: "assets/event-openday.jpg",
      description: "Conoce nuestras oficinas, habla con antiguos alumnos de FP ya contratados y descubre cómo evaluamos el potencial más allá del CV.",
      registered: false
    },
    {
      id: "ev-2",
      title: "Taller Práctico: APIs en Python y Despliegue Seguro",
      organizer: "CiberEscudo Cloud & LogiCart",
      dateBadge: "16 DIC · 16:30h",
      location: "Hub Innovación Tecnológica, Centro",
      spots: "8 plazas disponibles",
      image: "assets/event-workshop.jpg",
      description: "Sesión presencial de 2 horas con mentores senior donde resolverás un reto real y recibirás feedback directo para tus prácticas.",
      registered: true
    },
    {
      id: "ev-3",
      title: "Jornada Speed Networking FP & Empresas Locales",
      organizer: "Cámara de Comercio y ConectaFP",
      dateBadge: "14 ENE · 10:00h",
      location: "Auditorio Empresarial Sur",
      spots: "26 plazas disponibles",
      image: "assets/company-finance.jpg",
      description: "Entrevistas rápidas de 10 minutos con responsables de selección de 15 empresas colaboradoras que buscan perfiles DAW, DAM, ASIR y Administración.",
      registered: false
    }
  ],

  companyApplicants: [
    {
      id: "cand-1",
      studentName: "Laura Gómez",
      cycle: "2º CFGS DAW",
      center: "IES Valle del Sol",
      offerTitle: "Desarrollador/a Web Frontend & Python",
      matchScore: "94% afinidad",
      status: "Entrevista programada",
      statusClass: "status-interview",
      avatar: "assets/avatar-laura.jpg"
    },
    {
      id: "cand-2",
      studentName: "Carlos Ruiz",
      cycle: "2º CFGS DAM",
      center: "IES Valle del Sol",
      offerTitle: "Desarrollador/a Web Frontend & Python",
      matchScore: "88% afinidad",
      status: "En revisión",
      statusClass: "status-review",
      avatar: null
    },
    {
      id: "cand-3",
      studentName: "Sofía Martínez",
      cycle: "2º CFGS DAW",
      center: "CIFP Tecnológico Sur",
      offerTitle: "Desarrollador/a Web Frontend & Python",
      matchScore: "91% afinidad",
      status: "Seleccionada · FFEOE",
      statusClass: "status-selected",
      avatar: null
    }
  ],

  instituteStudents: [
    {
      id: "stu-1",
      name: "Laura Gómez",
      initials: "LG",
      cycle: "2º CFGS DAW",
      applicationsSummary: "4 candidaturas (1 seleccionada · 1 entrevista)",
      selectedCompany: "PixelVanguard Estudio",
      practicePhase: "Pendiente de inicio (Marzo)",
      hoursDone: 0,
      hoursTotal: 400,
      lastCheck: "Pre-acuerdo validado por tutora",
      agreementStatus: "Firmado por todas las partes",
      agreementComplete: true,
      signatures: { alumno: true, empresa: true, centro: true }
    },
    {
      id: "stu-2",
      name: "Carlos Ruiz",
      initials: "CR",
      cycle: "2º CFGS DAM",
      applicationsSummary: "3 candidaturas (1 seleccionada)",
      selectedCompany: "LogiCart Digital Hub",
      practicePhase: "En curso · Semana 6 de 10",
      hoursDone: 240,
      hoursTotal: 400,
      lastCheck: "Seguimiento quincenal OK (hace 4 días)",
      agreementStatus: "Firmado por todas las partes",
      agreementComplete: true,
      signatures: { alumno: true, empresa: true, centro: true }
    },
    {
      id: "stu-3",
      name: "Sofía Martínez",
      initials: "SM",
      cycle: "2º CFGS DAW",
      applicationsSummary: "2 candidaturas (1 seleccionada)",
      selectedCompany: "NubeSur Tech Solutions",
      practicePhase: "En curso · Semana 8 de 10",
      hoursDone: 330,
      hoursTotal: 400,
      lastCheck: "Evaluación intermedia sobresaliente",
      agreementStatus: "Firmado por todas las partes",
      agreementComplete: true,
      signatures: { alumno: true, empresa: true, centro: true }
    },
    {
      id: "stu-4",
      name: "Javier López",
      initials: "JL",
      cycle: "2º CFGS ASIR",
      applicationsSummary: "3 candidaturas (2 en entrevista)",
      selectedCompany: "CiberEscudo Cloud S.L.",
      practicePhase: "Asignación confirmada",
      hoursDone: 40,
      hoursTotal: 380,
      lastCheck: "Esperando firma digital de la empresa",
      agreementStatus: "Pendiente firma empresa",
      agreementComplete: false,
      signatures: { alumno: true, empresa: false, centro: true }
    },
    {
      id: "stu-5",
      name: "Lucía Fernández",
      initials: "LF",
      cycle: "2º CFGS Administración",
      applicationsSummary: "2 candidaturas (1 seleccionada)",
      selectedCompany: "Consultoría Ágora Gestión",
      practicePhase: "Evaluación final completada",
      hoursDone: 370,
      hoursTotal: 370,
      lastCheck: "Acta final FFEOE cerrada",
      agreementStatus: "Firmado por todas las partes",
      agreementComplete: true,
      signatures: { alumno: true, empresa: true, centro: true }
    },
    {
      id: "stu-6",
      name: "Marcos Ortega",
      initials: "MO",
      cycle: "2º CFGS Robótica",
      applicationsSummary: "2 candidaturas (1 en revisión)",
      selectedCompany: "En proceso de selección",
      practicePhase: "Búsqueda activa · Tutoría",
      hoursDone: 0,
      hoursTotal: 400,
      lastCheck: "Recomendado a Mecatrónica Sur Iberia",
      agreementStatus: "Sin convenio asignado",
      agreementComplete: false,
      signatures: { alumno: false, empresa: false, centro: true }
    }
  ],

  companies: {
    "NubeSur Tech Solutions": {
      name: "NubeSur Tech Solutions S.L.",
      shortName: "NubeSur Tech Solutions",
      initials: "NS",
      bannerImage: "assets/company-tech.jpg",
      sector: "Desarrollo de Software, Cloud & Automatización Python",
      size: "48 empleados · Pyme tecnológica",
      location: "Parque Tecnológico Cartuja, Sevilla",
      website: "www.nubesurtech.es",
      tutorEmpresa: "José Antonio Morales",
      description: "En NubeSur Tech Solutions desarrollamos plataformas SaaS a medida, automatizaciones en Python e integraciones cloud para pymes industriales y comercios de toda España. Acompañamos a cada estudiante de FP con mentoría semanal.",
      workFields: ["Desarrollo Web Full-Stack (JS / React)", "Automatización y Backend con Python", "Arquitectura Cloud y DevOps", "UX/UI y Producto Digital"],
      stats: { students: "18", hireRate: "72%", rating: "4.9 / 5" }
    },
    "CiberEscudo Cloud S.L.": {
      name: "CiberEscudo Cloud S.L.",
      shortName: "CiberEscudo Cloud S.L.",
      initials: "CE",
      bannerImage: "assets/company-cloud.jpg",
      sector: "Ciberseguridad, Redes Corporativas y Sistemas Cloud",
      size: "65 empleados · Empresa especializada",
      location: "Madrid / Remoto",
      website: "www.ciberescudocloud.es",
      tutorEmpresa: "Marta Domínguez",
      description: "Protegemos infraestructuras críticas y redes empresariales mediante monitorización 24/7, hardening Linux y arquitectura cloud segura. Ofrecemos entornos de laboratorio reales para alumnado de ASIR.",
      workFields: ["Ciberseguridad Defensiva (SOC)", "Administración Linux y Redes", "Cloud AWS / Azure", "Continuidad de Negocio"],
      stats: { students: "14", hireRate: "68%", rating: "4.8 / 5" }
    },
    "PixelVanguard Estudio": {
      name: "PixelVanguard Estudio",
      shortName: "PixelVanguard Estudio",
      initials: "PV",
      bannerImage: "assets/company-design.jpg",
      sector: "Diseño UX/UI, Marketing Digital y Maquetación",
      size: "22 empleados · Agencia creativa",
      location: "Málaga",
      website: "www.pixelvanguard.es",
      tutorEmpresa: "Clara Jiménez",
      description: "Estudio digital enfocado en diseño de productos web, sistemas de diseño en Figma y estrategias de posicionamiento SEO/SEM para marcas innovadoras.",
      workFields: ["Diseño UX/UI y Figma", "Maquetación HTML5 / CSS3", "Analítica Web y SEO", "Campañas Digitales"],
      stats: { students: "11", hireRate: "64%", rating: "4.9 / 5" }
    },
    "Mecatrónica Sur Iberia": {
      name: "Mecatrónica Sur Iberia",
      shortName: "Mecatrónica Sur Iberia",
      initials: "MS",
      bannerImage: "assets/company-industry.jpg",
      sector: "Automatización Industrial, Robótica y Mantenimiento 4.0",
      size: "110 empleados · Ingeniería industrial",
      location: "Valencia",
      website: "www.mecatronicasur.es",
      tutorEmpresa: "Raúl Paredes",
      description: "Integramos células robotizadas, PLCs industriales y sensórica IoT para líneas de producción automatizadas con formación práctica directa en planta.",
      workFields: ["Programación PLC", "Robótica Colaborativa", "Sensórica IoT Industrial", "Mantenimiento Predictivo"],
      stats: { students: "24", hireRate: "79%", rating: "4.8 / 5" }
    },
    "Consultoría Ágora Gestión": {
      name: "Consultoría Ágora Gestión",
      shortName: "Consultoría Ágora Gestión",
      initials: "AG",
      bannerImage: "assets/company-finance.jpg",
      sector: "Asesoría Empresarial, Contabilidad y Gestión Laboral",
      size: "30 empleados · Consultoría corporativa",
      location: "Sevilla",
      website: "www.agoragestion.es",
      tutorEmpresa: "Beatriz Lozano",
      description: "Acompañamos a pymes y autónomos en su gestión contable, fiscal, facturación electrónica y administración de personal mediante herramientas ERP modernas.",
      workFields: ["Contabilidad y Fiscalidad", "Gestión Laboral y Nóminas", "ERP Corporativo", "Atención Documental"],
      stats: { students: "16", hireRate: "70%", rating: "4.7 / 5" }
    },
    "LogiCart Digital Hub": {
      name: "LogiCart Digital Hub",
      shortName: "LogiCart Digital Hub",
      initials: "LC",
      bannerImage: "assets/company-ecom.jpg",
      sector: "Tecnología E-Commerce, APIs Logísticas y Datos",
      size: "54 empleados · Tech Hub",
      location: "Barcelona (Híbrido)",
      website: "www.logicart.io",
      tutorEmpresa: "Sergio Vela",
      description: "Desarrollamos soluciones de software para comercio electrónico, trazabilidad logística en tiempo real e integración de APIs de alto rendimiento.",
      workFields: ["Backend Python / Node", "Integración APIs REST", "Bases de Datos SQL", "Docker y Microservicios"],
      stats: { students: "15", hireRate: "75%", rating: "4.8 / 5" }
    }
  },

  studentProfiles: {
    "Laura Gómez": {
      name: "Laura Gómez",
      initials: "LG",
      avatar: "assets/avatar-laura.jpg",
      cycle: "2º CFGS Desarrollo de Aplicaciones Web (DAW)",
      center: "IES Valle del Sol",
      location: "Sevilla · Andalucía",
      email: "laura.gomez@iesvalledelsol.es",
      availability: "Jornada completa (mañanas) · Inicio Marzo",
      headline: "Desarrolladora Web Junior en formación | HTML5, CSS3, JavaScript, Python & SQL",
      bio: "Estudiante apasionada por el desarrollo de interfaces limpias y aplicaciones web funcionales. Me motiva aprender en entornos reales junto a equipos técnicos.",
      cvFile: "CV_Laura_Gomez_DAW_2026.pdf",
      skills: ["JavaScript (ES6+)", "Python", "HTML5 & CSS3", "React / SPA", "SQL & PostgreSQL", "Git / GitHub"],
      languages: ["Español (Nativo)", "Inglés (B2 · Cambridge)"],
      projects: [
        { name: "Gestor de Incidencias FP", stack: "Python + Flask + SQLite", desc: "Aplicación web interna para registrar incidencias de aula con panel de seguimiento." },
        { name: "Portal de Eventos Escolares", stack: "JavaScript + CSS Grid", desc: "Interfaz responsive con buscador en vivo y filtros por departamento." }
      ]
    },
    "Carlos Ruiz": {
      name: "Carlos Ruiz",
      initials: "CR",
      avatar: null,
      cycle: "2º CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)",
      center: "IES Valle del Sol",
      location: "Sevilla · Andalucía",
      email: "carlos.ruiz@iesvalledelsol.es",
      availability: "Incorporación inmediata · Modalidad presencial o híbrida",
      headline: "Desarrollador Multiplataforma Junior | Java, Python, APIs REST & Bases de Datos",
      bio: "Estudiante resolutivo con enfoque en desarrollo backend, integración de servicios REST y aplicaciones de gestión para escritorio y móvil.",
      cvFile: "CV_Carlos_Ruiz_DAM_2026.pdf",
      skills: ["Java", "Python", "SQL / PostgreSQL", "APIs REST", "Docker básico", "Git"],
      languages: ["Español (Nativo)", "Inglés (B1)"],
      projects: [
        { name: "App Control de Inventario", stack: "Java + MySQL", desc: "Aplicación de escritorio para gestión de stock y albaranes con exportación PDF." }
      ]
    },
    "Sofía Martínez": {
      name: "Sofía Martínez",
      initials: "SM",
      avatar: null,
      cycle: "2º CFGS Desarrollo de Aplicaciones Web (DAW)",
      center: "CIFP Tecnológico Sur",
      location: "Sevilla · Andalucía",
      email: "sofia.martinez@cifpsur.es",
      availability: "En prácticas actualmente · Semana 8 de 10",
      headline: "Desarrolladora Frontend & UX | TypeScript, CSS Moderno, Python & Accesibilidad",
      bio: "Apasionada por la usabilidad, la accesibilidad web y el código mantenible. Disfruto colaborando en equipos ágiles.",
      cvFile: "CV_Sofia_Martinez_DAW_2026.pdf",
      skills: ["JavaScript / TypeScript", "HTML5 & CSS3", "Figma", "Python", "Testing básico", "Scrum"],
      languages: ["Español (Nativo)", "Inglés (B2)"],
      projects: [
        { name: "Rediseño Portal Biblioteca", stack: "HTML5 + CSS + JS", desc: "Catálogo accesible con búsqueda instantánea y reserva de préstamos." }
      ]
    },
    "Javier López": {
      name: "Javier López",
      initials: "JL",
      avatar: null,
      cycle: "2º CFGS Administración de Sistemas Informáticos en Red (ASIR)",
      center: "IES Valle del Sol",
      location: "Sevilla · Andalucía",
      email: "javier.lopez@iesvalledelsol.es",
      availability: "Asignado a CiberEscudo Cloud S.L.",
      headline: "Técnico Junior de Sistemas, Redes y Ciberseguridad | Linux, Windows Server & Cloud",
      bio: "Interesado en administración de redes seguras, automatización de scripts en Bash/Python y despliegue de servicios en la nube.",
      cvFile: "CV_Javier_Lopez_ASIR_2026.pdf",
      skills: ["Linux / Bash", "Redes TCP/IP", "Virtualización", "Docker", "Hardening", "Python"],
      languages: ["Español (Nativo)", "Inglés (B1)"],
      projects: [
        { name: "Monitorización de Red con Zabbix", stack: "Linux + Docker + Zabbix", desc: "Despliegue automatizado de alertas de disponibilidad para servidores de aula." }
      ]
    },
    "Lucía Fernández": {
      name: "Lucía Fernández",
      initials: "LF",
      avatar: null,
      cycle: "2º CFGS Administración y Finanzas",
      center: "IES Valle del Sol",
      location: "Sevilla · Andalucía",
      email: "lucia.fernandez@iesvalledelsol.es",
      availability: "Evaluación final completada (370 h)",
      headline: "Técnica en Administración y Finanzas | Contabilidad, ERP, Fiscalidad & Excel Avanzado",
      bio: "Organizada, metódica y con gran facilidad para la gestión documental, facturación electrónica y trato profesional con clientes.",
      cvFile: "CV_Lucia_Fernandez_AF_2026.pdf",
      skills: ["Contabilidad General", "ERP Facturación", "Excel Avanzado", "Gestión Laboral", "Atención al cliente"],
      languages: ["Español (Nativo)", "Inglés (B2)"],
      projects: [
        { name: "Simulación Pyme Integral", stack: "ERP Contable + Excel", desc: "Ciclo completo de facturación, conciliación bancaria y liquidaciones trimestrales." }
      ]
    },
    "Marcos Ortega": {
      name: "Marcos Ortega",
      initials: "MO",
      avatar: null,
      cycle: "2º CFGS Automatización y Robótica Industrial",
      center: "IES Valle del Sol",
      location: "Sevilla · Andalucía",
      email: "marcos.ortega@iesvalledelsol.es",
      availability: "Disponible inmediatamente · Jornada completa",
      headline: "Técnico en Automatización y Robótica | Programación PLC, Sensórica IoT & CAD Eléctrico",
      bio: "Estudiante práctico orientado a la resolución de averías en planta, programación de autómatas y digitalización industrial.",
      cvFile: "CV_Marcos_Ortega_ARI_2026.pdf",
      skills: ["PLC Siemens / TIA Portal", "Robótica Industrial", "Electrónica", "IoT", "Mantenimiento"],
      languages: ["Español (Nativo)", "Inglés (B1)"],
      projects: [
        { name: "Celda Clasificadora Automatizada", stack: "PLC + Sensores Ópticos", desc: "Programación de secuencia automática con panel HMI de diagnóstico." }
      ]
    }
  },

  about: {
    whoWeAre: {
      title: "¿Qué somos y qué hacemos?",
      lead: "ConectaFP es la plataforma que une de forma rápida, cercana y segura a estudiantes de Formación Profesional, empresas y centros educativos.",
      body: "Digitalizamos todo el ciclo de las prácticas formativas (FFEOE): desde el descubrimiento del talento joven por parte de las pymes y grandes empresas hasta la generación automática de los convenios y el seguimiento docente."
    },
    origin: {
      title: "¿De dónde surge la idea de ConectaFP?",
      paragraphs: [
        "ConectaFP nace tras observar una desconexión diaria en las aulas y empresas: estudiantes de FP Básica, Grado Medio y Grado Superior con sólida preparación práctica encontraban enormes barreras para conseguir su primera oportunidad laboral por no tener experiencia previa.",
        "Al mismo tiempo, muchas empresas —especialmente pymes y autónomos— desconocían el valor real que estos perfiles aportan y percibían acoger alumnado en prácticas como una carga administrativa y de tiempo. Por su parte, los tutores de los institutos invertían semanas en contactar empresas y tramitar documentos de la FFEOE.",
        "Decidimos crear una herramienta única bajo un modelo freemium que conecte a las tres partes e implique también a asociaciones empresariales y cámaras de comercio locales como facilitadores del tejido productivo."
      ]
    },
    concerns: [
      {
        icon: "sparkles",
        title: "Visibilizar el potencial sin experiencia",
        desc: "Nos preocupa que el talento joven quede oculto tras un CV en blanco. Destacamos proyectos académicos, competencias reales y afinidad técnica."
      },
      {
        icon: "award",
        title: "Demostrar valor desde la primera semana",
        desc: "Ayudamos a medir el progreso del estudiante durante sus prácticas para que la empresa compruebe su aportación desde los primeros días."
      },
      {
        icon: "fileCheck",
        title: "Eliminar la carga burocrática FFEOE",
        desc: "Automatizamos la generación de acuerdos, anexos y firmas digitales tripartitas para que empresas y docentes ahorren tiempo real."
      },
      {
        icon: "users",
        title: "Cercanía con el tejido local",
        desc: "Colaboramos con cámaras de comercio, asociaciones empresariales y eventos presenciales para acercar el aula a las empresas del entorno."
      }
    ],
    pillars: [
      {
        icon: "graduation",
        role: "Para Estudiantes de FP",
        desc: "Búsqueda centralizada de prácticas en empresas verificadas, acceso a eventos presenciales y seguimiento claro del estado de cada candidatura."
      },
      {
        icon: "building",
        role: "Para Empresas",
        desc: "Publicación ágil de ofertas, acceso a talento joven con garantías y reducción drástica de tiempos y costes de selección y gestión."
      },
      {
        icon: "shield",
        role: "Para Centros Educativos",
        desc: "Automatización de búsqueda de empresas colaboradoras, trámites documentales FFEOE y seguimiento en tiempo real de todo el alumnado."
      }
    ],
    faqs: [
      {
        q: "¿Tiene algún coste utilizar ConectaFP para los alumnos o centros educativos?",
        a: "ConectaFP funciona bajo un modelo freemium. El acceso para estudiantes es completamente gratuito, y tanto empresas como centros disponen de funcionalidades gratuitas esenciales para conectar y gestionar ofertas, con planes avanzados para automatización documental a gran escala."
      },
      {
        q: "¿Cómo garantiza la plataforma que las empresas y ofertas son reales?",
        a: "Todas las empresas colaboradoras pasan por un proceso de verificación vinculado a los centros educativos de FP y a las asociaciones empresariales o cámaras de comercio locales adheridas."
      },
      {
        q: "¿Cómo funciona la automatización de la documentación FFEOE?",
        a: "Cuando una empresa selecciona a un alumno, ConectaFP rellena automáticamente los datos del estudiante, la empresa, el centro, las horas y los tutores, generando el acuerdo FFEOE listo para firma digital por las tres partes."
      },
      {
        q: "Somos una pyme sin departamento de RR.HH., ¿nos costará mucho tiempo gestionar un alumno?",
        a: "No. Ese es precisamente uno de nuestros objetivos principales: publicar una oferta lleva menos de 2 minutos, filtramos perfiles compatibles con tu sector y el seguimiento con el tutor del instituto queda centralizado en un mismo panel."
      },
      {
        q: "¿Qué modalidades de prácticas se pueden ofrecer o solicitar?",
        a: "La plataforma admite prácticas en modalidad Presencial, Híbrido y Full Teletrabajo, siempre adaptadas a la familia profesional y al convenio validado por el centro educativo."
      },
      {
        q: "¿Para qué sirven los eventos presenciales dentro de ConectaFP?",
        a: "Permiten que los estudiantes conozcan a las empresas cara a cara antes de empezar las prácticas mediante jornadas Open Day, talleres técnicos y sesiones de speed networking."
      }
    ]
  }
};
