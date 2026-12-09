/**
 * Blog «Historias del taller» (solo en español).
 *
 * Cada historia sale de una publicación de @jc_atelier.gt: los hechos son
 * los que dice el post (quién diseñó, qué hizo el taller) y el resto explica
 * el oficio en general, sin inventar detalles del proyecto. Los textos usan
 * `**negrita**`, que se resuelve al renderizar.
 *
 * Las fotos de artistas son referencia del trabajo (ver `BLOG.disclaimer`);
 * si alguien reclama, se quita la imagen del post y listo.
 */

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  /** Pares etiqueta/valor, para «quién hizo qué». */
  facts?: Array<{ label: string; value: string }>;
  /** Pasos numerados. */
  steps?: Array<{ title: string; body: string }>;
  /** Viñetas simples. */
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** Fecha de la publicación de Instagram de la que sale la historia. */
  date: string;
  category: string;
  minutes: number;
  image?: { slug: string; alt: string; position: string };
  source: string;
  intro: string[];
  sections: BlogSection[];
  cta: { title: string; body: string };
}

export const BLOG = {
  title: "Historias del taller",
  description:
    "Proyectos de JC Atelier para artistas, marcas y producciones, contados desde el patrón hasta la prenda terminada. Y lo que ese oficio significa para tu ropa.",
  eyebrow: "Blog",
  read: "Leer",
  back: "Blog",
  more: "Sigue leyendo",
  photoNote: "Foto de referencia del trabajo. Ver la nota al pie de la página.",
  minutes: (n: number) => `${n} min de lectura`,
  ctaTitle: "El mismo oficio, para tu ropa",
} as const;

export const posts: BlogPost[] = [
  {
    slug: "outfit-gira-post-malone",
    title: "El outfit de gira de Post Malone: patrón y confección desde el taller",
    description:
      "Cómo JC Atelier hizo el patrón, la muestra y la confección de un outfit para la gira de Post Malone, con diseño y bordado de High Society, Beverly Hills.",
    date: "2025-09-05",
    category: "Escenario",
    minutes: 3,
    image: { slug: "ig-post-malone", alt: "Post Malone en concierto con el outfit de gira", position: "object-[center_30%]" },
    source: "https://www.instagram.com/p/DOP029EDkyo/",
    intro: [
      "Cuando un artista sale de gira, la ropa tiene que verse impecable bajo las luces, aguantar horas de movimiento y quedarle exactamente como la imaginó el diseñador. Para uno de los outfits de la gira de **Post Malone**, ese trabajo pasó por las manos de JC Atelier.",
    ],
    sections: [
      {
        heading: "Quién hizo qué",
        facts: [
          { label: "Diseño y bordado", value: "High Society, Beverly Hills, California" },
          { label: "Patrón, muestra y confección", value: "JC Atelier" },
        ],
        paragraphs: [
          "Es la forma en que suele trabajarse la ropa de escenario: el diseñador define la idea y los detalles, y el taller convierte ese diseño en una prenda real que se pueda poner, mover y lavar. JC Atelier también hizo el patrón y la muestra de un vestido para el mismo proyecto con High Society.",
        ],
      },
      {
        heading: "Del diseño al escenario",
        steps: [
          { title: "El patrón", body: "Se traza a partir del diseño y de las medidas, pieza por pieza. De ese papel depende que la prenda caiga bien." },
          { title: "La muestra", body: "Antes de cortar la tela final se arma una prueba para revisar la caída, el largo y la comodidad." },
          { title: "La confección", body: "Con el patrón ajustado se corta y se cose la prenda final, con los acabados que pide el escenario." },
        ],
      },
      {
        heading: "Lo que esto significa para tu ropa",
        paragraphs: [
          "El mismo oficio que sirve para una gira internacional es el que usamos en Guatemala para **ajustar tu ropa**. Entallamos una camisa, cambiamos el zipper de una chumpa, bajamos una talla o hacemos el ruedo original de tus jeans con el mismo cuidado por la caída y los acabados.",
        ],
      },
    ],
    cta: {
      title: "¿Tienes una prenda que no te queda como debería?",
      body: "Mándanos una foto por WhatsApp y te decimos si tiene arreglo y en cuánto tiempo la tienes lista.",
    },
  },
  {
    slug: "outfits-fuerza-regida",
    title: "Fuerza Regida: outfits y chalecos de cuero hechos en el taller",
    description:
      "Los outfits y los chalecos de cuero de Fuerza Regida, con costura y acabados de JC Atelier. Lo que enseña el cuero de escenario sobre cuidar y arreglar tu chumpa.",
    date: "2025-08-28",
    category: "Cuero",
    minutes: 3,
    image: { slug: "ig-fuerza-regida", alt: "Integrante de Fuerza Regida en el escenario con chaleco de cuero", position: "object-[center_40%]" },
    source: "https://www.instagram.com/reel/DN7Jdb7jjYy/",
    intro: [
      "Para el grupo **Fuerza Regida**, JC Atelier trabajó en dos frentes: la **confección de sus outfits** y un proyecto de **chalecos de cuero**, con costura y acabados del taller. Cada prenda buscó reflejar el carácter y la fuerza de su música, con la elegancia y el detalle que distinguen al taller.",
    ],
    sections: [
      {
        heading: "Coser cuero no es coser tela",
        paragraphs: [
          "El cuero no perdona errores: cada puntada deja un agujero permanente, así que no se puede descoser y volver a intentar como en la tela. Por eso los chalecos de escenario piden:",
        ],
        bullets: [
          "**Patrón preciso** desde el principio, porque no hay margen para corregir sobre la pieza.",
          "**Puntada y aguja adecuadas** al grosor del cuero.",
          "**Acabados limpios** en orillas y costuras, que se ven de cerca en cada foto y cada video.",
        ],
      },
      {
        heading: "Lo que esto significa para tu chumpa de cuero",
        paragraphs: [
          "Esa experiencia es la que aplicamos en Guatemala cuando nos traes una **chumpa o chaleco de cuero**: cambio de zipper, ajuste de mangas o reparación de costuras, cuidando que el arreglo no se note.",
        ],
      },
    ],
    cta: {
      title: "¿Tu chumpa de cuero necesita un arreglo?",
      body: "Mándanos una foto por WhatsApp y te decimos qué se puede hacer.",
    },
  },
  {
    slug: "jeans-grafiteados-ass-pizza",
    title: "Jeans grafiteados para Ass Pizza: cuando el patrón sostiene al arte",
    description:
      "Patrones y costura de JC Atelier para unos jeans grafiteados de Ass Pizza. Por qué un buen patrón importa tanto en una prenda de arte como en tus jeans de todos los días.",
    date: "2025-10-15",
    category: "Mezclilla",
    minutes: 2,
    image: { slug: "ig-jeans-grafiteados", alt: "Jeans grafiteados en tonos rosa, verde y negro sobre un maniquí", position: "object-[center_20%]" },
    source: "https://www.instagram.com/p/DP2hwWgjeB9/",
    intro: [
      "Unos jeans pintados con grafiti son, antes que nada, unos jeans: si el tiro, la pierna o la cintura no quedan bien, el arte no luce. Para estos **jeans grafiteados de Ass Pizza**, JC Atelier hizo los **patrones y la costura**.",
    ],
    sections: [
      {
        heading: "El patrón, la parte que no se ve",
        paragraphs: ["En una prenda de arte el patrón es la base invisible:"],
        bullets: [
          "Define **cómo cae la pierna** y dónde quedan las costuras, que interrumpen o acompañan el dibujo.",
          "Determina **el tiro y la cintura**, que deciden si la prenda se usa o se queda colgada.",
          "Permite **repetir la prenda** si el artista quiere más de una.",
        ],
      },
      {
        heading: "Lo que esto significa para tus jeans",
        paragraphs: [
          "Los jeans son la prenda que más arreglamos: **ruedo original** para conservar el desgaste de fábrica, **cintura y tiro** ajustados y **zippers** nuevos. Es el mismo oficio, aplicado al jean que ya tienes.",
        ],
      },
    ],
    cta: {
      title: "¿Tus jeans favoritos te quedan largos o flojos?",
      body: "Mándanos una foto por WhatsApp y te decimos cómo los dejamos.",
    },
  },
  {
    slug: "vestuario-the-mysterious-benedict-society",
    title: "Vestuario para series: patrones y costura para The Mysterious Benedict Society",
    description:
      "JC Atelier hizo los patrones y la costura del vestuario de la segunda temporada de The Mysterious Benedict Society, con diseño de High Society, Beverly Hills.",
    date: "2025-09-03",
    category: "Series",
    minutes: 3,
    source: "https://www.instagram.com/p/DOJtFyuEqSQ/",
    intro: [
      "La ropa de una serie tiene que verse igual en cada escena, aunque se grabe en días distintos y la usen actores que se mueven todo el tiempo. Para la **segunda temporada de The Mysterious Benedict Society**, JC Atelier se encargó de los **patrones y la costura** del vestuario, con diseño de **High Society**, Beverly Hills, California.",
    ],
    sections: [
      {
        heading: "Lo que pide el vestuario de televisión",
        bullets: [
          "**Repetición exacta.** A menudo una misma prenda se hace en varias copias idénticas, para cambios o por si se daña en el rodaje, y deben coincidir hasta en el último detalle.",
          "**Forros y detalles interiores** bien resueltos, porque la cámara se acerca.",
          "**Ajuste al cuerpo de cada actor**, con pruebas antes de la entrega final.",
        ],
      },
      {
        heading: "Lo que esto significa para tu ropa",
        paragraphs: [
          "Esa misma disciplina de patrón y prueba es la que aplicamos a la **confección a medida** y a los **ajustes** en Guatemala: una prenda que cae bien no es casualidad, es medida, prueba y corrección.",
        ],
      },
    ],
    cta: {
      title: "¿Quieres una prenda hecha a tu medida?",
      body: "Escríbenos por WhatsApp y conversemos tu idea.",
    },
  },
];

/** Busca una historia por slug. Lanza en build si no existe. */
export function post(slug: string): BlogPost {
  const found = posts.find((p) => p.slug === slug);
  if (!found) throw new Error(`No existe la historia "${slug}".`);
  return found;
}
