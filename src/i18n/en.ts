import type { Dictionary } from "./es";

/** Traducción al inglés. Tipada contra `Dictionary`: si falta una clave, no compila. */
export const en: Dictionary = {
  meta: {
    home: {
      title: "JC Atelier | Tailor & clothing alterations with home service in Guatemala",
      description:
        "Tailor with over 30 years of craft: clothing alterations, hems, zipper replacement, jacket fitting and size reduction. Home service available. Free quotes on WhatsApp.",
    },
    services: {
      title: "Clothing alterations: hems, zippers, fitting & resizing | JC Atelier",
      description:
        "Taking in, jacket and blazer fitting, zipper replacement, size reduction, original denim hems and custom tailoring. Ready in 2 to 4 days. Free quotes on WhatsApp.",
    },
    gallery: {
      title: "Our work | JC Atelier",
      description:
        "Garments made and altered by hand at JC Atelier: jackets, trousers, shirts and pattern making. Over 30 years of craft.",
    },
    about: {
      title: "About JC Atelier | Over 30 years of craft",
      description:
        "From the workshops of Los Angeles to Guatemala. Learn the story and the working method behind JC Atelier.",
    },
  },

  nav: {
    home: "Home",
    services: "Services",
    gallery: "Our work",
    about: "About",
    cta: "Get a quote",
    blog: "Blog",
    menu: "Menu",
    close: "Close",
    openMenu: "Open navigation menu",
    skipToContent: "Skip to content",
    tagline: "Tailoring · Guatemala",
  },

  hero: {
    eyebrow: "Tailoring & alterations · Guatemala",
    title: "Tailoring so precise, nobody notices.",
    subtitle:
      "Taking in and fitting, zipper replacement, size reduction and original denim hems. We pick up your garment at home or you send it to us, and we bring it back ready.",
    credentials: "30 years of craft, with work for artists like Post Malone and Fuerza Regida.",
    ctaPrimary: "Get a quote",
    ctaSecondary: "See services",
    imageAlt: "Hands cutting dark fabric with scissors next to a measuring tape",
    measures: [
      { label: "Waist", value: 82, unit: "cm" },
      { label: "Sleeve length", value: 61, unit: "cm" },
      { label: "Hem", value: -3, unit: "cm" },
    ],
    tileLabel: "No. 01 · Fit",
    tileTitle: "Made to your measure",
    tileNote: "30+ years of craft",
    scrollHint: "Scroll to see",
  },

  trust: {
    experience: "years of craft",
    homeService: "Home service",
    homeServiceNote: "By appointment",
    whatsapp: "We reply on WhatsApp",
    whatsappNote: "No forms, no waiting",
    handmade: "Made by hand",
    handmadeNote: "One piece at a time",
  },

  services: {
    eyebrow: "What we do",
    title: "Services",
    subtitle:
      "From a simple hem to a full garment. If you don't see what you need, just ask on WhatsApp.",
    ctaCard: "Ask on WhatsApp",
    ctaSection: "Get a quote with a photo",
    rowCta: "Get a quote",
    photoAlts: {
      cinta: "Measuring tape and scissors on sand-colored satin",
      ruedos: "Folded jeans with their hems showing, on a table",
    },
    items: {
      alteraciones: {
        title: "Alterations",
        short: "Taking in and fitting for shirts, trousers, blazers, jackets and dresses.",
        description:
          "Taking in, sleeves, shoulders, waists and lengths on shirts, trousers, blazers, jackets and dresses. We work on the garment you already own so it falls the way it should, respecting the original cut and finishes.",
        bullets: ["Waist and side adjustments", "Sleeve and shoulder fitting", "Drape and length correction"],
      },
      zippers: {
        title: "Zipper replacement",
        short: "New zippers for trousers, jackets, dresses, bags and backpacks.",
        description:
          "We replace the full zipper, matching the colour and type as closely as possible to the original so the repair goes unnoticed. Invisible and jacket zippers included.",
        bullets: ["Invisible zippers", "Jacket and trouser zippers", "Bags, backpacks and accessories"],
      },
      tallas: {
        title: "Size reduction",
        short: "We take a garment down a size without losing its shape.",
        description:
          "We reduce the garment from its structural seams, not just the sides. The result keeps the proportions of the original design instead of looking pulled tight.",
        bullets: ["One size or several", "Seams rebuilt properly", "Original silhouette preserved"],
      },
      ruedos: {
        title: "Machine & original hems",
        short: "Clean hems, including the original denim hem.",
        description:
          "We hem by machine with whatever finish the garment calls for, and we also do the original hem: keeping the factory stitching and fading on jeans while shortening them.",
        bullets: ["Original denim hem", "Blind hem", "Trousers, skirts and dresses"],
      },
      medida: {
        title: "Custom tailoring",
        short: "A garment built from scratch on your own pattern.",
        description:
          "We draft the pattern from your measurements, an idea or a reference garment, and make the complete piece. The process includes fitting sessions before delivery.",
        bullets: ["Pattern drafted to your measurements", "Fitting sessions included", "Fabric and finish selection"],
      },
    },
  },

  how: {
    eyebrow: "How it works",
    title: "Your garment comes and goes without you leaving home",
    subtitle: "It all starts with a photo on WhatsApp.",
    stepLabel: "Step",
    of: "of",
    illo: {
      chat: "How much to take up the hem?",
      photo: "photo.jpg",
      route: "Your home → Workshop",
      stitch: "3 mm topstitch",
      ready: "Ready",
      reply: "Sure! Quote coming today.",
      callouts: {
        quote: ["Photo of the garment", "What you need", "Same-day reply"],
        route: ["Your home", "Workshop", "Pickup"],
        stitch: ["Needle", "Presser foot", "Topstitch"],
        ready: ["Fitted to you", "Delivery tag"],
      },
    },
    steps: [
      {
        title: "Get a quote with a photo",
        body: "Send us the garment on WhatsApp and tell us what you need.",
        tag: "Price the same day",
      },
      {
        title: "We pick it up or you send it",
        body: "A courier picks up your garment within our service area, or send it from anywhere in Guatemala. If the alteration calls for it, we take measurements at your place.",
        tag: "Your choice",
      },
      {
        title: "We work on it in the workshop",
        body: "Your garment stays in the same hands from start to finish, nothing subcontracted.",
        tag: "2 to 4 days",
      },
      {
        title: "We bring it back ready",
        body: "We deliver it back to your door. If anything doesn't sit the way you expected, we adjust it.",
        tag: "Return delivery included",
      },
    ],
  },

  gallery: {
    eyebrow: "Portfolio",
    title: "Our work",
    subtitle:
      "Garments developed and made across three decades of craft, between Los Angeles and Guatemala.",
    cta: "I want something like this",
    viewAll: "See all our work",
    region: "Portfolio gallery",
    prev: "See previous pieces",
    next: "See more pieces",
    close: "Close",
    scrollHint: "Swipe to see more",
    zoom: (title: string) => `Enlarge: ${title}`,
    counter: (index: number, total: number) => `${index} of ${total}`,
  },

  about: {
    eyebrow: "About",
    title: "Thirty years making clothes fit right",
    lead: "JC Atelier came out of the craft, not out of a catalogue.",
    body: [
      "For over three decades we worked in pattern making, sample development and garment production for brands and designers in Los Angeles, California. That path left behind something you don't pick up quickly: understanding why a garment falls the way it does, and knowing where to cut into it without ruining it.",
      "Today that same workshop is in Guatemala and works directly with people. The difference is that now the garment we're altering is yours, and the measurements we take are yours.",
      "Every job passes through the same hands from start to finish. We don't send pieces out or subcontract the finishing.",
    ],
    stats: {
      years: "years of experience",
      garments: "garments worked on",
      handmade: "made in our own workshop",
    },
    cta: "Let's talk on WhatsApp",
  },


  cover: {
    eyebrow: "Tailoring service",
    subtitle: "Alterations and made-to-measure garments · Guatemala",
    experience: "30+ years of experience",
    imageAlt: "The JC Atelier tailor in his workshop, next to the sewing machine and the wall of thread",
  },

  trajectory: {
    eyebrow: "Track record",
    title: "From pattern to tour",
    subtitle:
      "Thirty years of pattern making and sewing between Los Angeles and Guatemala. The same craft we now use to alter your clothes.",
    creditsLabel: "Has also made garments for",
    credits: ["Post Malone", "Fuerza Regida", "The Mysterious Benedict Society", "High Society Beverly Hills", "Holdat", "Ass Pizza"],
    featured: {
      postMalone: {
        title: "Tour outfit · Post Malone*",
        body: "Pattern, sample and sewing by JC Atelier. Design and embroidery by High Society, Beverly Hills.",
        alt: "Post Malone performing in his tour outfit",
        href: "/blog/outfit-gira-post-malone/",
      },
      fuerzaRegida: {
        title: "Leather vests · Fuerza Regida*",
        body: "Leather sewing and finishing by JC Atelier.",
        alt: "Fuerza Regida member on stage wearing a leather vest",
        href: "/blog/outfits-fuerza-regida/",
      },
    },
    moreTitle: "More from the workshop",
    more: {
      jeans: { title: "Graffiti jeans · Ass Pizza", alt: "Graffiti jeans in pink, green and black on a mannequin" },
      indigo: { title: "Indigo jacket", alt: "Indigo denim jacket with white topstitching, hanging in the workshop" },
      highSociety: { title: "Piece for High Society", alt: "Detail of a green garment with mint lining and a zipper" },
    },
    readMore: "Read the story",
    scrollHint: "Keep scrolling",
    blogLink: "Read the stories on our blog (in Spanish)",
  },

  faq: {
    eyebrow: "Questions",
    title: "Before you write to us",
    imageAlt: "Two spools of white thread on a wooden table",
    items: [
      {
        q: "How much does an alteration cost?",
        a: "It depends on the garment and the work. A hem isn't the same as taking a blazer down two sizes. Send us a photo on WhatsApp and we'll quote you before you come in — quotes are free.",
      },
      {
        q: "How long does it take?",
        a: "Most simple alterations are ready in two to four days. Custom tailoring takes longer because it involves fitting sessions. We confirm the date once we've seen the garment.",
      },
      {
        q: "How does the home service work?",
        a: "We come to your home or office to take measurements and collect the garment, by appointment. It's available within our service area — message us with your area and we'll confirm.",
      },
      {
        q: "Do you alter designer and workwear jackets?",
        a: "Yes. We replace zippers, adjust sleeves and shoulders, and take in jackets and blazers, including designer pieces and workwear. We make sure the repair doesn't show and the garment keeps its shape.",
      },
      {
        q: "Can you keep the original hem on my jeans?",
        a: "Yes. We shorten the jeans while keeping the factory stitching and fading of the hem, so you can't tell they were cut. For dress trousers we do a blind hem.",
      },
      {
        q: "Do you alter evening and prom dresses?",
        a: "Yes. We adjust the length and fit of evening and graduation dresses. If it's for an event with a date, write to us early so we can fit in a try-on before delivery.",
      },
      {
        q: "What should I bring to the try-on?",
        a: "The garment, plus the shoes and underwear you'll actually wear it with. Those change the length and the drape more than you'd think, especially on trousers and dresses.",
      },
      {
        q: "Do you work on garments I didn't buy from you?",
        a: "Yes — that's most of what we do. We alter clothing from any source, including second-hand and inherited pieces.",
      },
      {
        q: "Do you make garments from scratch?",
        a: "Yes. We draft the pattern from your measurements, from an idea, or from a garment you already like the fit of, and make the complete piece.",
      },
    ],
  },

  fitting: {
    eyebrow: "Put your message together",
    title: "Get a quote",
    subtitle: "Put your message together and we'll open WhatsApp with it written out. Just hit send.",
    serviceLabel: "What do you need?",
    garmentLabel: "What garment is it?",
    modeLabel: "How will your garment reach us?",
    submit: "Open WhatsApp",
    note: "We reply during business hours. We don't store your details — the message goes straight to WhatsApp.",
    garments: [
      "Trousers",
      "Jeans",
      "Dress",
      "Skirt",
      "Shirt or blouse",
      "Blazer or jacket",
      "Suit",
      "Something else",
    ],
    modes: {
      studio: "I'll bring or send it",
      home: "Home pickup",
    },
  },

  finalCta: {
    eyebrow: "Let's start",
    title: "Got something that doesn't fit?",
    body: "Send us a photo on WhatsApp and we'll tell you whether it can be fixed, what it costs, and how soon it'll be ready.",
    button: "Message us on WhatsApp",
    instagram: "See on Instagram",
  },

  contact: {
    title: "Contact",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    hours: "Business hours",
    area: "Home service area",
    closed: "Closed",
    days: {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
    },
  },

  footer: {
    about:
      "Tailor and sewing workshop in Guatemala. Clothing alterations and custom tailoring backed by more than 30 years of craft.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    credit: "Website by",
    disclaimer:
      "* Photos and names of artists and brands are shown as a reference of the pattern making and sewing done by JC Atelier. They belong to their respective owners, and mentioning them does not imply sponsorship or endorsement.",
  },

  whatsapp: {
    generic: "Hi JC Atelier, I saw your website and I'd like to ask you something.",
    fittingIntro: "Hi JC Atelier, I'd like a quote for an alteration.",
    serviceField: "Service",
    garmentField: "Garment",
    modeField: "Delivery",
    serviceInquiry: (service: string) =>
      `Hi JC Atelier, I'm interested in your ${service} service. Could you tell me more?`,
    galleryInquiry: "Hi JC Atelier, I saw your portfolio and I'd like something similar. Can we talk?",
    ariaLabel: "Message JC Atelier on WhatsApp",
  },

  locale: {
    switchTo: "Español",
    switchLabel: "Switch language to Spanish",
    current: "English",
  },

  notFound: {
    title: "This page doesn't exist",
    body: "The link you followed doesn't lead anywhere. You can head back home or message us directly.",
    home: "Go home",
  },
};
