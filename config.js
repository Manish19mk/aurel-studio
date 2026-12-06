/* ==========================================================================
   AUREL STUDIO — SITE CONFIGURATION
   --------------------------------------------------------------------------
   Edit this file to customise the website. Every value below is rendered
   into index.html at runtime. No HTML editing is required for the fields
   included here.

   • Limited inline HTML is allowed in headline fields: <em> for italic
     emphasis and <br> for a line break.
   • Image paths are relative to index.html.
   • Colours are written as CSS colour values and are applied to :root.
   • The contact form is intentionally not connected to a backend. Set
     contact.form.endpoint to a URL that accepts a JSON POST to enable it.
   ========================================================================== */

window.AUREL_CONFIG = {
  /* ------------------------------------------------------------------ */
  /*  SEO                                                                */
  /* ------------------------------------------------------------------ */
  seo: {
    title: 'AUREL Studio — Architecture & Interior Design, Lisbon',
    description:
      'AUREL is a Lisbon-based architecture and interior design studio shaping quiet, enduring spaces for living, working and gathering.',
    url: 'https://manish19mk.github.io/aurel-studio/',
    ogImage: 'assets/images/og.webp',
    themeColor: '#f3eee6',
  },

  /* ------------------------------------------------------------------ */
  /*  Brand                                                              */
  /* ------------------------------------------------------------------ */
  brand: {
    name: 'AUREL Studio',
    wordmark: 'AUREL',
    wordmarkSuffix: 'STUDIO',
    tagline: 'Spaces Shaped with Intent.',
    founded: '2014',
    city: 'Lisbon',
    country: 'Portugal',
    shortDescription:
      'An architecture and interior design practice shaping quiet, enduring spaces in Portugal and beyond.',
  },

  /* ------------------------------------------------------------------ */
  /*  Brand colours — applied as CSS custom properties                   */
  /* ------------------------------------------------------------------ */
  theme: {
    ivory: '#f3eee6',
    paper: '#faf6ee',
    paper2: '#e9e1d4',
    ink: '#171512',
    charcoal: '#1c1915',
    charcoal2: '#262119',
    stone: '#676054',
    bronze: '#a9774d',
    bronzeDeep: '#855733',
    line: 'rgba(23, 21, 18, 0.16)',
    lineLight: 'rgba(243, 238, 230, 0.18)',
  },

  /* ------------------------------------------------------------------ */
  /*  Navigation                                                         */
  /* ------------------------------------------------------------------ */
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Studio', href: '#studio' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  navCta: { label: 'Start a Project', href: '#contact' },

  /* ------------------------------------------------------------------ */
  /*  Hero                                                               */
  /* ------------------------------------------------------------------ */
  hero: {
    eyebrow: 'Architecture & Interiors — Lisbon',
    headingLines: ['Spaces That', 'Speak <em>Beyond</em>', 'Form.'],
    description:
      'An architecture and interior design studio shaping quiet, enduring spaces — for living, working and gathering.',
    primaryCta: { label: 'Explore Projects', href: '#projects' },
    secondaryCta: { label: 'Discover Our Studio', href: '#studio' },
    image: 'assets/images/hero.webp',
    imageAlt:
      'A tranquil courtyard with a still reflecting pool, stone arcade and a single olive tree in warm evening light.',
    imageCaption: 'Courtyard Retreat — Mallorca, 2024',
    meta: [
      { label: 'Est.', value: '2014' },
      { label: 'Based in', value: 'Lisbon, PT' },
      { label: 'Practice', value: 'Architecture & Interiors' },
    ],
    scrollLabel: 'Scroll to explore',
  },

  /* ------------------------------------------------------------------ */
  /*  Ticker                                                             */
  /* ------------------------------------------------------------------ */
  ticker: [
    'Residential',
    'Interior Architecture',
    'Hospitality',
    'Commercial',
    'Spatial Planning',
    'Design Consultation',
  ],

  /* ------------------------------------------------------------------ */
  /*  Studio                                                             */
  /* ------------------------------------------------------------------ */
  studio: {
    eyebrow: '01 — The Studio',
    heading: 'Designing Spaces. <em>Defining</em> Experiences.',
    intro:
      'We are a Lisbon-based studio working across architecture, interiors and spatial identity. Our practice is built on a simple belief: the most memorable spaces are felt before they are understood.',
    body:
      'Founded in 2014, AUREL brings together architects, interior designers and makers. We work at the intersection of context and craft — listening closely, drawing slowly, and building with materials that age with grace.',
    image: 'assets/images/studio-main.webp',
    imageAlt:
      'A tall arched window with a linen curtain, casting warm light and soft shadow across a hand-finished plaster wall.',
    detailImage: 'assets/images/studio-detail.webp',
    detailAlt:
      'A close study of a plaster wall in low afternoon light, with a linen-bound book resting on a travertine ledge.',
    imageCaption: 'Studio study — Príncipe Real, Lisbon',
    principles: [
      {
        title: 'Context & Culture',
        text: 'We read a place before we draw: its climate, its history, the way people already move through it.',
      },
      {
        title: 'Purpose & Function',
        text: 'Beauty follows use. Every plan begins with how a space must work, then unfolds from there.',
      },
      {
        title: 'Material & Form',
        text: 'Few materials, used honestly — stone, timber, plaster and bronze — letting texture and light do the rest.',
      },
    ],
    signature: {
      line: 'Aurel Studio',
      note: 'Architecture & Interiors',
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Projects                                                           */
  /*  cols: width in a 12-column grid. offset: top offset in vw.         */
  /*  ratio: CSS aspect-ratio for the image.                              */
  /* ------------------------------------------------------------------ */
  projects: {
    eyebrow: '02 — Selected Work',
    heading: 'A study in <em>light</em>, material and use.',
    intro:
      'Six projects, each a response to a particular place and the life it holds. Private homes, interiors, workplaces and places to stay.',
    note: 'Selected 2021 — 2024',
    items: [
      {
        id: 'solace',
        index: '01',
        title: 'The Solace Residence',
        category: 'Residential Architecture',
        location: 'Comporta, Portugal',
        year: '2024',
        description:
          'A quiet pavilion of concrete and glass set between pine dunes, organised around a shaded courtyard and a long reflecting pool.',
        longDescription:
          'The house is conceived as a sequence of thresholds: dune, courtyard, colonnade, room. A single concrete roof plane gathers the programme beneath it, while deep overhangs temper the Atlantic light. Materials were chosen for how they will weather — board-formed concrete, oak, limestone and a restrained bronze detail.',
        image: 'assets/images/project-solace.webp',
        alt: 'A modern low-slung concrete villa with warm glowing glass walls and a reflecting pool at dusk.',
        cols: 7,
        offset: 0,
        ratio: '4 / 3',
        facts: [
          { label: 'Location', value: 'Comporta, Portugal' },
          { label: 'Year', value: '2024' },
          { label: 'Area', value: '420 m²' },
          { label: 'Scope', value: 'Architecture & Interiors' },
          { label: 'Status', value: 'Completed' },
        ],
      },
      {
        id: 'casa-terra',
        index: '02',
        title: 'Casa Terra',
        category: 'Luxury Interior Design',
        location: 'Lisbon, Portugal',
        year: '2023',
        description:
          'A warm sequence of plaster rooms in the heart of the city, where terracotta, travertine and afternoon light set the pace.',
        longDescription:
          'Casa Terra reimagines a nineteenth-century apartment as a series of calm, tactile rooms. Existing ceilings were restored; new openings frame the light. A palette of pigmented lime plaster, travertine, oak and aged bronze creates continuity from threshold to terrace, with every junction detailed by hand.',
        image: 'assets/images/project-casa.webp',
        alt: 'A warm terracotta-toned room with two arched windows, a linen daybed and sunlight across the floor.',
        cols: 5,
        offset: 13,
        ratio: '3 / 4',
        facts: [
          { label: 'Location', value: 'Lisbon, Portugal' },
          { label: 'Year', value: '2023' },
          { label: 'Area', value: '260 m²' },
          { label: 'Scope', value: 'Interior Architecture' },
          { label: 'Status', value: 'Completed' },
        ],
      },
      {
        id: 'monolith',
        index: '03',
        title: 'The Monolith House',
        category: 'Contemporary Residence',
        location: 'Alentejo, Portugal',
        year: '2022',
        description:
          'A single board-formed volume in the dry landscape, carved by a deep threshold and a shaft of southern light.',
        longDescription:
          'Sited on a gentle rise, the house reads as a single mass from the approach. Its plan is organised around a shaded internal court, with a deep entry reveal that tempers the Alentejo sun. The material palette is deliberately narrow: board-formed concrete inside and out, oak, and a single bronze plane at the door.',
        image: 'assets/images/project-monolith.webp',
        alt: 'A monolithic board-formed concrete house facade in strong sunlight with deep shadowed openings.',
        cols: 5,
        offset: 4,
        ratio: '4 / 5',
        facts: [
          { label: 'Location', value: 'Alentejo, Portugal' },
          { label: 'Year', value: '2022' },
          { label: 'Area', value: '310 m²' },
          { label: 'Scope', value: 'Architecture' },
          { label: 'Status', value: 'Completed' },
        ],
      },
      {
        id: 'atelier',
        index: '04',
        title: 'Atelier 27',
        category: 'Creative Workspace',
        location: 'Porto, Portugal',
        year: '2023',
        description:
          'A former joinery transformed into a light-filled studio, where long tables and tall windows invite collaboration.',
        longDescription:
          'Atelier 27 preserves the spirit of the original workshop while introducing a calm, contemporary working environment. New openings bring daylight deep into the plan; a long oak table anchors the main room. Services are exposed and painted out, and the existing concrete floor was retained and polished.',
        image: 'assets/images/project-atelier.webp',
        alt: 'A light-filled creative studio with a long table, tall windows and warm morning light.',
        cols: 7,
        offset: 0,
        ratio: '4 / 3',
        facts: [
          { label: 'Location', value: 'Porto, Portugal' },
          { label: 'Year', value: '2023' },
          { label: 'Area', value: '540 m²' },
          { label: 'Scope', value: 'Interior Architecture' },
          { label: 'Status', value: 'Completed' },
        ],
      },
      {
        id: 'courtyard',
        index: '05',
        title: 'The Courtyard Retreat',
        category: 'Hospitality',
        location: 'Mallorca, Spain',
        year: '2024',
        description:
          'A boutique retreat of arcades, water and shade — a place designed to slow the day down.',
        longDescription:
          'Twelve rooms are arranged around a sequence of courtyards, each with its own character and quality of light. The architecture is deliberately quiet: lime-washed walls, local stone, deep arcades and a long reflecting pool. Interiors continue the material story with linen, oak and hand-thrown ceramics.',
        image: 'assets/images/project-courtyard.webp',
        alt: 'A serene hotel courtyard with limestone arcades, a still pool and an ivy-clad wall with an arched window.',
        cols: 6,
        offset: 9,
        ratio: '3 / 4',
        facts: [
          { label: 'Location', value: 'Mallorca, Spain' },
          { label: 'Year', value: '2024' },
          { label: 'Area', value: '1,240 m²' },
          { label: 'Scope', value: 'Architecture & Interiors' },
          { label: 'Status', value: 'Completed' },
        ],
      },
      {
        id: 'form-function',
        index: '06',
        title: 'Form & Function',
        category: 'Commercial Interior',
        location: 'Madrid, Spain',
        year: '2021',
        description:
          'A sculptural stair becomes the centrepiece of a double-height lobby, drawn in travertine and bronze.',
        longDescription:
          'The project transforms a dated commercial lobby into a generous, light-filled arrival space. A new sculptural stair connects two levels and acts as the social heart of the building. Travertine, bronze and a restrained lighting scheme give the space a quiet civic presence, while the original structural grid remains legible.',
        image: 'assets/images/project-form.webp',
        alt: 'A sculptural curved staircase in a minimal travertine lobby, lit by a large skylight.',
        cols: 6,
        offset: 0,
        ratio: '4 / 3',
        facts: [
          { label: 'Location', value: 'Madrid, Spain' },
          { label: 'Year', value: '2021' },
          { label: 'Area', value: '880 m²' },
          { label: 'Scope', value: 'Interior Architecture' },
          { label: 'Status', value: 'Completed' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  Philosophy / 3D                                                    */
  /* ------------------------------------------------------------------ */
  philosophy: {
    eyebrow: '03 — Design Philosophy',
    statement: 'We design for the moment a room falls <em>quiet</em>.',
    body:
      'Architecture is more than form. It is the way morning light crosses a plaster wall, the weight of a stone threshold underfoot, the pause between one space and the next. Our work begins with these atmospheres — then works backward into plan, section and detail.',
    caption: 'Form Study 01 — Arch, Monolith, Sphere',
    hint: 'Move your cursor to explore',
    materials: ['Travertine', 'Board-formed concrete', 'Bronze'],
    textureImage: 'assets/images/texture.webp',
    textureAlt:
      'A close-up of concrete and stone with raking afternoon light and long architectural shadows.',
    textureCaption: 'Material study — plaster, concrete, bronze',
    fallbackImage: 'assets/images/project-form.webp',
  },

  /* ------------------------------------------------------------------ */
  /*  Services                                                           */
  /* ------------------------------------------------------------------ */
  services: {
    eyebrow: '04 — Services',
    heading: 'Considered from <em>every</em> angle.',
    intro:
      'Architecture and interiors under one roof, so that structure, material and detail are never an afterthought.',
    note: {
      text: 'Not sure where to begin?',
      linkLabel: 'Book a consultation',
      href: '#contact',
    },
    items: [
      {
        title: 'Architectural Design',
        text: 'New-build residences and pavilions, from first sketch to completion — including feasibility, concept, planning and site stages.',
      },
      {
        title: 'Interior Architecture',
        text: 'Spatial sequences, joinery and material palettes designed as one complete idea, not applied at the end.',
      },
      {
        title: 'Residential Design',
        text: 'Homes shaped around the rituals of the people who live in them, with a calm and enduring material language.',
      },
      {
        title: 'Commercial Spaces',
        text: 'Workplaces, retail and hospitality environments with a clear identity and a generous sense of arrival.',
      },
      {
        title: 'Spatial Planning',
        text: 'Feasibility studies, concept options and layouts that unlock the potential of a site or an existing building.',
      },
      {
        title: 'Design Consultation',
        text: 'Focused advice on materials, lighting, proportions and the details that make a space feel resolved.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  Process                                                            */
  /* ------------------------------------------------------------------ */
  process: {
    eyebrow: '05 — Process',
    heading: 'From first reading to <em>final</em> detail.',
    intro:
      'A clear, collaborative process — four stages that keep the idea intact from conversation to handover.',
    stages: [
      {
        number: '01',
        title: 'Discover',
        text: 'We listen, walk the site and gather the conditions — light, climate, constraints, ambition. A shared brief is written before a line is drawn.',
      },
      {
        number: '02',
        title: 'Conceptualize',
        text: 'Sketches, models and material studies test the idea at different scales. We agree on the atmosphere and the plan together.',
      },
      {
        number: '03',
        title: 'Design',
        text: 'The concept is resolved into drawings, specifications and details. Consultants are coordinated; materials are sampled and selected.',
      },
      {
        number: '04',
        title: 'Realize',
        text: 'We stay close to the build — reviewing work on site, protecting the design intent and refining the final details with the makers.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  Statistics — fictional demonstration figures                       */
  /* ------------------------------------------------------------------ */
  stats: {
    eyebrow: 'The practice in numbers',
    note: 'Demonstration figures — edit in config.js.',
    items: [
      { value: 12, suffix: '+', label: 'Years of Practice' },
      { value: 48, suffix: '', label: 'Completed Projects' },
      { value: 16, suffix: '', label: 'Design Collaborators' },
      { value: 8, suffix: '', label: 'Design Awards', pad: true },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  Contact                                                            */
  /* ------------------------------------------------------------------ */
  contact: {
    eyebrow: '06 — Contact',
    heading: 'Have a <em>Space</em> in Mind?',
    description:
      'Tell us about the site, the light and the life you want to make room for. We read every message and reply personally.',
    email: 'studio@aurelstudio.com',
    phone: '', // optional, e.g. '+351 210 000 000'
    address: ['Rua da Boavista 68', '1200-068 Lisbon, Portugal'],
    coordinates: '38.7169° N, 9.1486° W',
    availability: 'Accepting new commissions for 2026 — 2027.',
    form: {
      /* Leave empty to show the "not connected" notice. Set to a URL that
         accepts a JSON POST { name, email, projectType, message } to enable
         real submissions. */
      endpoint: '',
      submitLabel: 'Start a Conversation',
      projectTypes: [
        'Residential architecture',
        'Interior architecture',
        'Hospitality',
        'Commercial / workplace',
        'Consultation',
        'Something else',
      ],
      note:
        'This form is a demo and is not connected to a backend. Configure contact.form.endpoint in config.js to receive submissions, or email us directly.',
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Social links — replace with the studio's real profiles             */
  /* ------------------------------------------------------------------ */
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],

  /* ------------------------------------------------------------------ */
  /*  Footer                                                             */
  /* ------------------------------------------------------------------ */
  footer: {
    note: 'AUREL Studio is an architecture and interior design practice based in Lisbon, working internationally.',
    columns: [
      {
        title: 'Navigate',
        links: [
          { label: 'Home', href: '#home' },
          { label: 'Studio', href: '#studio' },
          { label: 'Projects', href: '#projects' },
          { label: 'Services', href: '#services' },
          { label: 'Contact', href: '#contact' },
        ],
      },
      {
        title: 'Practice',
        links: [
          { label: 'Philosophy', href: '#philosophy' },
          { label: 'Process', href: '#process' },
          { label: 'Start a Project', href: '#contact' },
        ],
      },
    ],
    credit: 'Site by AUREL Studio. Built with Three.js & GSAP.',
    copyright: 'AUREL Studio. All rights reserved.',
  },

  /* ------------------------------------------------------------------ */
  /*  Feature switches                                                   */
  /* ------------------------------------------------------------------ */
  options: {
    preloader: true,
    progressBar: true,
    enable3D: true,
    ticker: true,
  },
};
