/**
 * Diccionario español. Es la fuente de verdad del contenido y define el
 * tipo `Dictionary`; `en.ts` se declara contra ese tipo, así que cualquier
 * clave faltante o sobrante en inglés falla en compilación.
 */
export const es = {
  meta: {
    home: {
      title: "JC Atelier | Sastrería y arreglos de ropa a domicilio en Guatemala",
      description:
        "Sastre con más de 30 años de oficio: arreglos de ropa, ruedos, cambio de zipper, ajuste de chumpas y reducción de tallas. Servicio a domicilio. Cotiza gratis por WhatsApp.",
    },
    services: {
      title: "Arreglos de ropa: ruedos, zippers, entalles y tallas | JC Atelier",
      description:
        "Entalles, ajuste de chumpas y sacos, cambio de zipper, reducción de tallas, ruedo original de jeans y confección a medida. Listo en 2 a 4 días. Cotiza gratis por WhatsApp.",
    },
    gallery: {
      title: "Nuestro trabajo | JC Atelier",
      description:
        "Prendas confeccionadas y ajustadas a mano por JC Atelier: chaquetas, pantalones, camisas y patronaje. Más de 30 años de oficio.",
    },
    about: {
      title: "Sobre JC Atelier | Más de 30 años de oficio",
      description:
        "De los talleres de Los Ángeles a Guatemala. Conoce la historia y el método de trabajo de JC Atelier.",
    },
  },

  nav: {
    home: "Inicio",
    services: "Servicios",
    gallery: "Nuestro trabajo",
    about: "Nosotros",
    cta: "Cotiza tu arreglo",
    blog: "Blog",
    menu: "Menú",
    close: "Cerrar",
    openMenu: "Abrir menú de navegación",
    skipToContent: "Saltar al contenido",
    tagline: "Sastrería · Guatemala",
  },

  hero: {
    eyebrow: "Sastrería y arreglos de ropa · Guatemala",
    title: "Sastrería tan precisa que no se nota.",
    subtitle:
      "Ajustes y entalles, cambio de zipper, reducción de talla y ruedo original de jeans. Recogemos tu prenda a domicilio o nos la envías, y te la devolvemos lista.",
    credentials: "30 años de oficio, con trabajos para artistas como Post Malone y Fuerza Regida.",
    ctaPrimary: "Cotiza tu arreglo",
    ctaSecondary: "Ver servicios",
    imageAlt: "Manos cortando tela oscura con tijeras, junto a una cinta métrica",
    /** Lecturas de sastre sobre la foto: el toque tech-retro del hero. */
    measures: [
      { label: "Cintura", value: 82, unit: "cm" },
      { label: "Largo de manga", value: 61, unit: "cm" },
      { label: "Ruedo", value: -3, unit: "cm" },
    ],
    tileLabel: "N.º 01 · Ajuste",
    tileTitle: "Hecho a tu medida",
    tileNote: "+30 años de oficio",
    scrollHint: "Baja para ver",
  },

  trust: {
    experience: "años de oficio",
    homeService: "Servicio a domicilio",
    homeServiceNote: "Previa coordinación",
    whatsapp: "Respuesta por WhatsApp",
    whatsappNote: "Sin formularios ni esperas",
    handmade: "Hecho a mano",
    handmadeNote: "Pieza por pieza",
  },

  services: {
    eyebrow: "Qué hacemos",
    title: "Servicios",
    subtitle:
      "Desde un ruedo hasta una prenda completa. Si no ves lo que necesitas, pregúntanos por WhatsApp.",
    ctaCard: "Consultar por WhatsApp",
    ctaSection: "Cotiza con una foto",
    rowCta: "Cotizar",
    photoAlts: {
      cinta: "Cinta métrica y tijeras sobre una tela de satén color arena",
      ruedos: "Jeans doblados con el ruedo a la vista sobre una mesa",
    },
    items: {
      alteraciones: {
        title: "Alteraciones",
        short: "Entalles y ajustes en camisas, pantalones, sacos, chumpas y vestidos.",
        description:
          "Entalles, mangas, hombros, cinturas y largos en camisas, pantalones, sacos, chumpas y vestidos. Trabajamos sobre la prenda que ya tienes para que caiga como debe, respetando el corte y los acabados originales.",
        bullets: ["Entalle de cintura y costados", "Ajuste de mangas y hombros", "Corrección de caída y largo"],
      },
      zippers: {
        title: "Cambio de zippers",
        short: "Reemplazo de zipper en pantalones, chumpas, vestidos, bolsos y mochilas.",
        description:
          "Cambiamos el cierre completo buscando el color y el tipo más parecido al original, para que el arreglo no se note. Incluye cierres invisibles y de chumpa o chaqueta.",
        bullets: ["Cierres invisibles", "Cierres de chumpa, chaqueta y pantalón", "Bolsos, mochilas y accesorios"],
      },
      tallas: {
        title: "Reducción de tallas",
        short: "Bajamos una prenda de talla sin perder su forma.",
        description:
          "Reducimos la prenda desde las costuras estructurales, no solo de los costados. El resultado mantiene las proporciones del diseño original en lugar de verse apretado.",
        bullets: ["Una o varias tallas", "Reconstrucción de costuras", "Se conserva la línea original"],
      },
      ruedos: {
        title: "Ruedos a máquina y originales",
        short: "Ruedos limpios, incluido el ruedo original de jeans.",
        description:
          "Hacemos el ruedo a máquina con el acabado que pida la prenda, y también el ruedo original: conservamos la costura y el desgaste de fábrica del jean al acortarlo.",
        bullets: ["Ruedo original en mezclilla", "Ruedo invisible", "Pantalón, falda y vestido"],
      },
      medida: {
        title: "Confección a medida",
        short: "Una prenda hecha desde cero con tu patrón.",
        description:
          "Desarrollamos el patrón a partir de tus medidas, una idea o una prenda de referencia, y confeccionamos la pieza completa. El proceso incluye pruebas de ajuste antes de la entrega.",
        bullets: ["Patrón propio a tus medidas", "Pruebas de ajuste incluidas", "Elección de telas y acabados"],
      },
    },
  },

  how: {
    eyebrow: "Cómo funciona",
    title: "Tu prenda va y vuelve sin que salgas de casa",
    subtitle: "Todo empieza con una foto por WhatsApp.",
    stepLabel: "Paso",
    of: "de",
    illo: {
      chat: "¿Cuánto por subir el ruedo?",
      photo: "foto.jpg",
      route: "Tu casa → Taller",
      stitch: "Pespunte 3 mm",
      ready: "Lista",
      reply: "¡Claro! Te cotizamos hoy.",
      callouts: {
        quote: ["Foto de la prenda", "Lo que necesitas", "Respuesta el mismo día"],
        route: ["Tu casa", "Taller", "Recolección"],
        stitch: ["Aguja", "Prensatelas", "Pespunte"],
        ready: ["Ajustada a tu medida", "Etiqueta de entrega"],
      },
    },
    steps: [
      {
        title: "Cotiza con una foto",
        body: "Mándanos la prenda por WhatsApp y cuéntanos qué necesitas.",
        tag: "Precio el mismo día",
      },
      {
        title: "La recogemos o nos la envías",
        body: "Un motorista pasa por tu prenda en nuestra área de cobertura, o envíala tú desde cualquier lugar de Guatemala. Si el arreglo lo pide, tomamos medidas en tu casa.",
        tag: "Tú eliges",
      },
      {
        title: "La trabajamos en el taller",
        body: "Tu prenda pasa por las mismas manos de principio a fin, sin tercerizar nada.",
        tag: "2 a 4 días",
      },
      {
        title: "Te la devolvemos lista",
        body: "La llevamos de vuelta a tu puerta. Si algo no cae como esperabas, lo ajustamos.",
        tag: "Envío de regreso incluido",
      },
    ],
  },

  gallery: {
    eyebrow: "Portafolio",
    title: "Nuestro trabajo",
    subtitle:
      "Prendas desarrolladas y confeccionadas a lo largo de tres décadas de oficio, entre Los Ángeles y Guatemala.",
    cta: "Quiero algo así",
    viewAll: "Ver todo el trabajo",
    region: "Galería de trabajos",
    prev: "Ver trabajos anteriores",
    next: "Ver más trabajos",
    close: "Cerrar",
    scrollHint: "Desliza para ver más",
    zoom: (title: string) => `Ampliar: ${title}`,
    counter: (index: number, total: number) => `${index} de ${total}`,
  },

  about: {
    eyebrow: "Nosotros",
    title: "Treinta años haciendo que la ropa quede bien",
    lead: "JC Atelier nació del oficio, no de un catálogo.",
    body: [
      "Durante más de tres décadas trabajamos el patronaje, el desarrollo de muestras y la producción de prendas para marcas y diseñadores en Los Ángeles, California. Ese recorrido dejó algo que no se aprende rápido: entender por qué una prenda cae como cae, y saber dónde intervenirla sin arruinarla.",
      "Hoy ese mismo taller está en Guatemala y trabaja directo con las personas. La diferencia es que ahora la prenda que ajustamos es la tuya, y la medida que tomamos es la tuya.",
      "Cada trabajo pasa por las mismas manos de principio a fin. No mandamos piezas a terceros ni tercerizamos los acabados.",
    ],
    stats: {
      years: "años de experiencia",
      garments: "prendas trabajadas",
      handmade: "hecho en taller propio",
    },
    cta: "Conversemos por WhatsApp",
  },


  cover: {
    eyebrow: "Servicio de costura",
    subtitle: "Alteraciones y confección a medida · Guatemala",
    experience: "+30 años de experiencia",
    imageAlt: "El sastre de JC Atelier en su taller, junto a la máquina de coser y la pared de hilos",
  },

  trajectory: {
    eyebrow: "Trayectoria",
    title: "Del patrón a la gira",
    subtitle:
      "Treinta años de patronaje y confección entre Los Ángeles y Guatemala. El mismo oficio con el que ahora ajustamos tu ropa.",
    creditsLabel: "También ha confeccionado para",
    credits: ["Post Malone", "Fuerza Regida", "The Mysterious Benedict Society", "High Society Beverly Hills", "Holdat", "Ass Pizza"],
    featured: {
      postMalone: {
        title: "Outfit de gira · Post Malone*",
        body: "Patrón, muestra y confección por JC Atelier. Diseño y bordado de High Society, Beverly Hills.",
        alt: "Post Malone en concierto con el outfit de gira",
        href: "/blog/outfit-gira-post-malone/",
      },
      fuerzaRegida: {
        title: "Chalecos de cuero · Fuerza Regida*",
        body: "Costura y acabados en cuero por JC Atelier.",
        alt: "Integrante de Fuerza Regida en el escenario con chaleco de cuero",
        href: "/blog/outfits-fuerza-regida/",
      },
    },
    moreTitle: "Más trabajos del taller",
    more: {
      jeans: { title: "Jeans grafiteados · Ass Pizza", alt: "Jeans grafiteados en tonos rosa, verde y negro sobre un maniquí" },
      indigo: { title: "Chaqueta índigo", alt: "Chaqueta de mezclilla índigo con pespunte blanco, colgada en el taller" },
      highSociety: { title: "Pieza para High Society", alt: "Detalle de una prenda verde con forro menta y zipper" },
    },
    readMore: "Leer la historia",
    scrollHint: "Sigue bajando",
    blogLink: "Lee las historias en el blog",
  },

  faq: {
    eyebrow: "Preguntas",
    title: "Antes de escribirnos",
    imageAlt: "Dos carretes de hilo blanco sobre una mesa de madera",
    items: [
      {
        q: "¿Cuánto cuesta un arreglo?",
        a: "Depende de la prenda y del trabajo. Un ruedo no cuesta lo mismo que reducir un saco dos tallas. Mándanos una foto por WhatsApp y te damos el precio antes de que vengas: no cobramos por cotizar.",
      },
      {
        q: "¿Cuánto tardan?",
        a: "La mayoría de las alteraciones sencillas salen entre dos y cuatro días. Una confección a medida toma más, porque lleva pruebas de ajuste. Te confirmamos la fecha cuando veamos la prenda.",
      },
      {
        q: "¿Cómo funciona el servicio a domicilio?",
        a: "Vamos a tu casa u oficina a tomar medidas y recoger la prenda, con cita previa. Está disponible dentro del área de cobertura; escríbenos con tu zona y te confirmamos.",
      },
      {
        q: "¿Arreglan chumpas y chaquetas de marca?",
        a: "Sí. Cambiamos zippers, ajustamos mangas y hombros y entallamos chumpas, chaquetas y sacos, incluida ropa de marca y ropa de trabajo. Cuidamos que el arreglo no se note y que la prenda conserve su forma.",
      },
      {
        q: "¿Hacen el ruedo original en jeans?",
        a: "Sí. Acortamos el jean conservando la costura y el desgaste de fábrica del ruedo, así no se nota que se cortó. Para pantalón de vestir hacemos ruedo invisible.",
      },
      {
        q: "¿Arreglan vestidos de fiesta?",
        a: "Sí. Ajustamos el largo y el entalle de vestidos de fiesta y de graduación. Si es para un evento con fecha, escríbenos con tiempo para incluir una prueba antes de la entrega.",
      },
      {
        q: "¿Qué llevo a la prueba?",
        a: "La prenda, y los zapatos y la ropa interior con los que la vas a usar. Eso cambia el largo y la caída más de lo que parece, sobre todo en pantalón y vestido.",
      },
      {
        q: "¿Trabajan prendas que no compré con ustedes?",
        a: "Sí, es la mayor parte de lo que hacemos. Ajustamos ropa de cualquier procedencia, incluida ropa de segunda mano y prendas heredadas.",
      },
      {
        q: "¿Hacen confección a medida desde cero?",
        a: "Sí. Desarrollamos el patrón a partir de tus medidas, de una idea o de una prenda que te guste cómo queda, y confeccionamos la pieza completa.",
      },
    ],
  },

  fitting: {
    eyebrow: "Arma tu mensaje",
    title: "Cotiza tu arreglo",
    subtitle:
      "Arma tu mensaje y te abrimos WhatsApp con todo escrito. Solo le das enviar.",
    serviceLabel: "¿Qué necesitas?",
    garmentLabel: "¿Qué prenda es?",
    modeLabel: "¿Cómo nos llega tu prenda?",
    submit: "Abrir WhatsApp",
    note: "Te respondemos en horario de atención. No guardamos tus datos: el mensaje va directo a WhatsApp.",
    garments: [
      "Pantalón",
      "Jean",
      "Vestido",
      "Falda",
      "Camisa o blusa",
      "Saco, chumpa o chaqueta",
      "Traje",
      "Otra prenda",
    ],
    modes: {
      studio: "La llevo o la envío",
      home: "Recolección a domicilio",
    },
  },

  finalCta: {
    eyebrow: "Empecemos",
    title: "¿Tienes una prenda que no te queda?",
    body: "Mándanos una foto por WhatsApp y te decimos si tiene arreglo, cuánto cuesta y en cuánto tiempo la tenemos lista.",
    button: "Escribir por WhatsApp",
    instagram: "Ver en Instagram",
  },

  contact: {
    title: "Contacto",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    hours: "Horario de atención",
    area: "Área de servicio a domicilio",
    closed: "Cerrado",
    days: {
      monday: "Lunes",
      tuesday: "Martes",
      wednesday: "Miércoles",
      thursday: "Jueves",
      friday: "Viernes",
      saturday: "Sábado",
      sunday: "Domingo",
    },
  },

  footer: {
    about:
      "Sastrería y taller de costura en Guatemala. Arreglos de ropa y confección a medida con más de 30 años de oficio.",
    navTitle: "Navegación",
    contactTitle: "Contacto",
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
    credit: "Sitio web por",
    disclaimer:
      "* Las fotos y los nombres de artistas y marcas se muestran como referencia del trabajo de patronaje y confección realizado por JC Atelier. Pertenecen a sus respectivos dueños, y su mención no implica patrocinio ni respaldo.",
  },

  whatsapp: {
    /** El mensaje va en primera persona del cliente: convierte mucho mejor. */
    generic: "Hola JC Atelier, vi su sitio web y quiero hacerles una consulta.",
    fittingIntro: "Hola JC Atelier, quiero cotizar un arreglo.",
    serviceField: "Servicio",
    garmentField: "Prenda",
    modeField: "Entrega",
    serviceInquiry: (service: string) =>
      `Hola JC Atelier, me interesa el servicio de ${service}. ¿Me pueden dar más información?`,
    galleryInquiry: "Hola JC Atelier, vi su portafolio y quiero algo parecido. ¿Podemos conversar?",
    ariaLabel: "Escribir a JC Atelier por WhatsApp",
  },

  locale: {
    switchTo: "English",
    switchLabel: "Cambiar idioma a inglés",
    current: "Español",
  },

  notFound: {
    title: "Esta página no existe",
    body: "El enlace que seguiste no lleva a ningún lado. Puedes volver al inicio o escribirnos directo.",
    home: "Ir al inicio",
  },
};

/**
 * Sin `as const` a propósito: así los strings se ensanchan a `string` y el
 * diccionario en inglés puede satisfacer el tipo con sus propios textos.
 */
export type Dictionary = typeof es;
