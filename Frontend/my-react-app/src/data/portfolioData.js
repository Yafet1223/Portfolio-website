export const PALETTE_TOKENS = [
  {
    name: 'Mocha Sand',
    hex: '#C48B67',
    role: 'Warm Canvas & Contrast Band',
    description: 'Earthy sand highlights, editorial serif accents, and warm sunlit backdrops.',
  },
  {
    name: 'Coffee Brown',
    hex: '#593822',
    role: 'Hero Ground & Editorial Depth',
    description: 'Rich roasted espresso and coffee tones anchor typography and cards.',
  },
  {
    name: 'Tangerine Orange',
    hex: '#FE4D03',
    role: 'Sharp CTAs & Focal Energy',
    description: 'High-voltage tangerine buttons, index markers, and poster callouts.',
  },
];

export const HERO_DATA = {
  brand: 'YAFET',
  masthead: 'YAFET',
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ],
  leftStampTop: 'PORTFOLIO',
  leftStampSub: 'EDITION 2026',
  editionNumber: '026',
  editionTag: 'ISSUE',
  stackedHeadline: ['FROM', 'CONCEPT', 'TO CODE'],
  primaryCta: 'VIEW WORK',
  rightStampTop: 'CRAFTED IN',
  rightStampSub: 'REACT',
  cornerSerif: 'craft',
};

export const PROJECTS = [
  {
    id: 'roast-editorial',
    featured: true,
    index: '01',
    title: 'Solstice Lookbook Engine',
    category: 'Creative Dev',
    year: '2026',
    tagline: 'Magazine-grade editorial storefront with layered masthead typography and rapid checkout.',
    summary:
      'Built an immersive digital lookbook blending poster-style layouts, layered z-index imagery, crisp rectangular controls, and zero-jank product transitions.',
    impact: '3.4x session engagement',
    metrics: [
      { label: 'Avg Read Time', value: '4m 40s' },
      { label: 'Performance', value: '99' },
      { label: 'Conversion', value: '+38%' },
    ],
    stack: ['React 19', 'TypeScript', 'CSS Grid', 'Stripe'],
    liveUrl: '#contact',
  },
  {
    id: 'amber-analytics',
    featured: false,
    index: '02',
    title: 'Amber Studio Telemetry',
    category: 'Web Apps',
    year: '2026',
    tagline: 'High-contrast operations cockpit designed for warm dark-room clarity and fast triage.',
    summary:
      'Engineered real-time stream filtering, keyboard-first command palettes, and crisp Tangerine alert indicators for high-volume production logs.',
    impact: '110k events/min live',
    metrics: [
      { label: 'Query Speed', value: '14ms' },
      { label: 'Workspaces', value: '420+' },
      { label: 'Uptime', value: '99.99%' },
    ],
    stack: ['React', 'Node.js', 'WebSockets', 'PostgreSQL'],
    liveUrl: '#contact',
  },
  {
    id: 'terra-system',
    featured: false,
    index: '03',
    title: 'Terra Token Architecture',
    category: 'Design Systems',
    year: '2025',
    tagline: 'Warm-neutral multi-brand design system built with strict contrast ratios and modular blocks.',
    summary:
      'Standardized 38 UI primitives across marketing and product surfaces using CSS custom properties and automated accessibility checks.',
    impact: '46% faster ship cycle',
    metrics: [
      { label: 'Primitives', value: '38' },
      { label: 'WCAG AA', value: '100%' },
      { label: 'Adoption', value: '5 Teams' },
    ],
    stack: ['Figma', 'React', 'CSS Tokens', 'Storybook'],
    liveUrl: '#contact',
  },
  {
    id: 'dune-canvas',
    featured: false,
    index: '04',
    title: 'Dune Audio Archive',
    category: 'Creative Dev',
    year: '2025',
    tagline: 'Interactive discography & tour archive inspired by bold print posters and vinyl sleeves.',
    summary:
      'Crafted custom audio scrubbing, responsive poster grids, and instant route transitions for an independent creative collective.',
    impact: '24k monthly listeners',
    metrics: [
      { label: 'Tracks Indexed', value: '180+' },
      { label: 'Bounce Drop', value: '-29%' },
      { label: 'CLS', value: '0.00' },
    ],
    stack: ['Vite', 'React', 'Web Audio API', 'Motion'],
    liveUrl: '#contact',
  },
];

export const ABOUT_DATA = {
  eyebrow: '02 // ABOUT & DIRECTION',
  headingLead: 'Built like an editorial poster,',
  headingItalic: 'engineered to ship.',
  paragraphs: [
    'This second demo completely swaps in your Mocha Sand (#C48B67), Coffee Brown (#593822), and Tangerine Orange (#FE4D03) palette with a bold magazine-poster layout.',
    'Once you share your real descriptions—your name, role, bio, project stories, and links—we can plug every detail right into this architecture.',
  ],
  stats: [
    { value: '04+', label: 'Years Crafting Products' },
    { value: '25+', label: 'Shipped Web Experiences' },
    { value: '0.1s', label: 'Interaction Target' },
  ],
  timeline: [
    {
      period: '2025 — PRESENT',
      role: 'Full-Stack Developer & Creative Director',
      org: 'Independent Studio Demo',
      detail: 'Designing high-personality brand sites, React apps, and scalable backend services.',
    },
    {
      period: '2024 — 2025',
      role: 'Frontend UI Engineer',
      org: 'Product Lab Demo',
      detail: 'Owned design tokens, responsive poster layouts, and core dashboard performance.',
    },
    {
      period: '2023 — 2024',
      role: 'Creative Technologist',
      org: 'Digital Collective Demo',
      detail: 'Built interactive campaign launches, media players, and custom micro-interactions.',
    },
  ],
};

export const CAPABILITIES = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend & Interactive UI',
    subtitle: 'Editorial typography, tactile transitions, and rock-solid React code.',
    skills: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'CSS Grid / Motion', 'Accessibility'],
  },
  {
    id: 'direction',
    index: '02',
    title: 'Art Direction & Systems',
    subtitle: 'Poster-inspired visual hierarchy with scalable token architecture.',
    skills: ['Figma', 'Design Tokens', 'Brand Identity', 'Editorial Layout', 'Prototyping', 'UI Craft'],
  },
  {
    id: 'fullstack',
    index: '03',
    title: 'Backend & Production',
    subtitle: 'Reliable APIs, clean data models, and fast cloud deployments.',
    skills: ['Node.js', 'REST APIs', 'PostgreSQL', 'Authentication', 'CI/CD', 'Performance'],
  },
];
