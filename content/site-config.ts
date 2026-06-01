// ============================================================
// site-config.ts — single source of truth for copy + brand.
// WildFront Expeditions — guided expeditions, based in Patagonia, Chile.
// ============================================================

export const siteConfig = {
  company: {
    name: "WildFront Expeditions",
    tagline: "Guided journeys to the edge of the map",
    description:
      "Small-group expeditions into Patagonia and the world's last wild places — led by mountain guides who live where they work.",
    email: "hola@wildfront.cl",
    phone: "+56 61 2 410 880",
    location: "Puerto Natales, Patagonia, Chile",
  },

  brand: {
    primary: "#8A8348",
    accent: "#D9C394",
    bg: "#F4EFE3",
  },

  typography: {
    display: "Instrument Serif",
    body: "Work Sans",
    mono: "IBM Plex Mono",
  },

  seo: {
    siteUrl: "https://wildfront.cl",
    locale: "en_US",
    htmlLang: "en",
    defaultTitle: "WildFront Expeditions — Guided journeys to the edge of the map",
    defaultDescription:
      "Small-group guided expeditions across Patagonia and beyond — trekking, packrafting, ski-touring and base-camp journeys led by IFMGA-certified mountain guides.",
    defaultOgImage: "https://wildfront.cl/og-default.png",
    twitterHandle: "@wildfront",
    noindexPaths: ["/admin", "/api"],
    structuredData: {
      businessType: "TravelAgency",
      address: {
        streetAddress: "Eberhard 230",
        addressLocality: "Puerto Natales",
        addressRegion: "Magallanes",
        postalCode: "6160000",
        addressCountry: "CL",
      },
      priceRange: "$$$",
    },
  },

  socials: {
    instagram: "https://instagram.com/wildfront",
    youtube: "https://youtube.com/@wildfront",
    facebook: "https://facebook.com/wildfront",
  },

  hero: {
    h1: [
      { text: "Where the", accent: false },
      { text: "trail ends,", accent: true },
      { text: "we begin.", accent: false },
    ],
  },

  tagline: "Guided journeys to the edge of the map",

  servicesHeading: "Choose your expedition",
  sectionThemeWord: "untamed",

  services: [
    {
      slug: "torres-del-paine-circuit",
      name: "Torres del Paine — The Full Circuit",
      description:
        "Eight days around the Paine massif on the O-trek: John Gardner Pass, the Grey Glacier, and dawn at the towers before the crowds arrive.",
      highlights: ["8 days", "Max 8 guests", "Refugio + camp"],
    },
    {
      slug: "dientes-de-navarino",
      name: "Dientes de Navarino Traverse",
      description:
        "The southernmost trek on earth, below the Beagle Channel — five days of granite teeth, beaver meadows, and Cape Horn weather.",
      highlights: ["5 days", "Remote", "Expedition-grade"],
    },
    {
      slug: "patagonia-packraft",
      name: "Río Serrano Packraft & Trek",
      description:
        "Paddle from the Grey Glacier's calving face down the Serrano to the fjords, hiking the side valleys most groups never see.",
      highlights: ["6 days", "Water + trail", "Glacier put-in"],
    },
    {
      slug: "ski-touring-andes",
      name: "Volcán Ski-Touring, Lakes District",
      description:
        "Spring corn and volcano summits above Pucón — earn your turns on Villarrica and Quetrupillán with avalanche-certified guides.",
      highlights: ["7 days", "Sep–Oct", "Intermediate+"],
    },
    {
      slug: "cape-horn-sail",
      name: "Cape Horn Sailing Expedition",
      description:
        "A working expedition yacht through the Wollaston Islands to the Horn itself — landings, glaciers, and the loneliest lighthouse on the planet.",
      highlights: ["9 days", "Liveaboard", "Weather-dependent"],
    },
    {
      slug: "aysen-fjords",
      name: "Aysén Fjords Base Camp",
      description:
        "A roadless week from a fjord base camp in the Northern Patagonian Ice Field — hanging glaciers, marble caves, and zero light pollution.",
      highlights: ["7 days", "Boat-access", "Photography-friendly"],
    },
  ] as Array<{ name: string; slug: string; description: string; highlights?: string[] }>,

  gallery: [] as Array<{ src: string; alt: string; caption?: string }>,

  whyUs: {
    heading: "How we move through wild country",
    items: [
      {
        title: "Guides who live here",
        description:
          "Every trip is led by an IFMGA or AGP-certified guide who calls Patagonia home — not a seasonal contractor flown in for the summer.",
      },
      {
        title: "Eight guests, never more",
        description:
          "Small groups move faster, leave less, and reach camps the big operators can't. You'll know everyone's name by day two.",
      },
      {
        title: "Leave-no-trace, for real",
        description:
          "Pack-in, pack-out, carbon-offset logistics, and 3% of every booking funds Patagonian land trusts and trail crews.",
      },
    ],
  },

  process: [
    { step: 1, title: "Tell us your line", description: "A short inquiry — your dates, your experience, the country that's been pulling at you." },
    { step: 2, title: "We build the route", description: "Your guide drafts a day-by-day plan tuned to weather windows, fitness, and what you want to see." },
    { step: 3, title: "Kit & briefing", description: "Gear list, training notes, and a video call with your guide before you ever leave home." },
    { step: 4, title: "Into the field", description: "You walk in. We carry the logistics, the safety margin, and the local knowledge." },
  ] as Array<{ step: number; title: string; description: string }>,

  journal: [
    {
      slug: "reading-patagonia-weather",
      kicker: "Field Notes",
      title: "Reading Patagonia's weather before it reads you",
      excerpt:
        "Four seasons in an afternoon isn't a cliché down here — it's a planning constraint. How our guides decide when to move and when to wait.",
      date: "2026-04-18",
    },
    {
      slug: "what-fits-in-a-55-litre-pack",
      kicker: "Kit",
      title: "What actually fits in a 55-litre pack for eight days",
      excerpt:
        "A guide's real packing list for the O-circuit — no ultralight dogma, no dead weight, just what survives contact with a Paine storm.",
      date: "2026-03-02",
    },
    {
      slug: "the-case-for-going-slow",
      kicker: "Philosophy",
      title: "The case for going slow in fast country",
      excerpt:
        "Why we cap groups at eight and build rest days into every itinerary — and what that buys you when the light finally breaks.",
      date: "2026-01-21",
    },
  ] as Array<{ slug: string; kicker: string; title: string; excerpt: string; date: string }>,

  stats: [
    { value: "14", label: "Years guiding the south" },
    { value: "8", label: "Guests, maximum" },
    { value: "3%", label: "Of bookings to land trusts" },
    { value: "100%", label: "Local certified guides" },
  ] as Array<{ value: string; label: string }>,

  cta: {
    primary: "Start your inquiry",
    secondary: "See expeditions",
  },

  ctaBlock: {
    heading: "The window is short. The country is vast.",
    description:
      "Patagonian seasons are narrow and our groups are small — the best weeks book a year out. Tell us where you want to go.",
  },

  trustBar: [] as string[],

  scrollHero: {
    archetype: "C" as const,
    styleId: "expedition-editorial",
    assetMode: "live-generate" as const,
    imageUrl: "",
    frameCount: 0,
    scrollDistance: 0,
  },

  headerVariant: "split-edges" as const,
  footerVariant: "FT3" as const,

  motion: {
    scrollProgress: true,
    cursorFollower: false,
    intensity: "medium" as const,
  },
} as const;

export type SiteConfig = typeof siteConfig;
