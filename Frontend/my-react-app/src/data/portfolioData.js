export const PALETTE_TOKENS = [
  {
    name: 'Mocha Sand',
    hex: '#C48B67',
    role: 'Warm Surface & Contrast Cards',
    description: 'Softens dark espresso surfaces with earthy warmth and editorial accents.',
  },
  {
    name: 'Coffee Brown',
    hex: '#593822',
    role: 'Depth, Cards & Atmosphere',
    description: 'Rich roasted brown gradients anchor the Bento grid and typography.',
  },
  {
    name: 'Tangerine Orange',
    hex: '#FE4D03',
    role: 'Small Accent & Primary Actions',
    description: 'A concentrated orange highlight adds energy against the espresso palette.',
  },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/Yafet1223',
  linkedin: 'https://www.linkedin.com/in/yafet-getachew-5803aa382/',
  email: 'yafetman44@gmail.com',
};

export const HERO_DATA = {
  name: 'Yafet Getachew',
  role: 'AI & Backend Systems Engineer',
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ],
  statusText: 'Building AI Agents & Backend Systems',
  headlineLead: 'Engineering',
  headlineItalic: 'AI-powered',
  headlineTail: 'apps & backends.',
  summary:
    "Welcome! I'm Yafet Getachew, an Engineer passionate about building AI-powered applications, backend systems, and solving real-world problems through programming.",
  primaryCta: 'Scroll down to know more about me!',
  secondaryCta: 'Featured Projects',
  bentoCards: [
    {
      id: 'python',
      eyebrow: 'PRIMARY ENGINE',
      title: 'Python & Frameworks',
      detail: 'FastAPI, SQLAlchemy, FAISS, RAG pipelines & structured backend services.',
      tone: 'tangerine',
    },
    {
      id: 'agents',
      eyebrow: 'CORE FOCUS',
      title: 'AI Agents & Retrieval',
      detail: 'Personalized memory, multi-step workflows & transparent RAG debugging.',
      tone: 'mocha',
    },
    {
      id: 'js',
      eyebrow: 'ADDITIONAL TOOLING',
      title: 'JavaScript & React',
      detail: 'Clean interactive web interfaces paired with Python & PostgreSQL.',
      tone: 'coffee',
    },
  ],
};

export const ABOUT_DATA = {
  eyebrow: 'About Me',
  headingLead: 'Solving real-world problems',
  headingItalic: 'through programming.',
  paragraphs: [
    "Welcome! I'm Yafet Getachew, an Engineer passionate about building AI-powered applications, backend systems, and solving real-world problems through programming.",
    "I've built several projects focused on AI agents and backend development, primarily using Python and its frameworks and libraries, with JavaScript as an additional tool when needed.",
  ],
  scrollPrompt: 'Scroll down to know more about me!',
  pillars: [
    {
      id: 'agents',
      label: 'AI Agents',
      headline: 'Context-aware & multi-step workflows',
      description:
        'From persistent-memory assistants like Luma to multi-workflow content platforms and hybrid FAISS/BM25 retrieval inspection in RagDebug.',
      tags: ['Python', 'RAG', 'FAISS & BM25', 'Persistent Memory'],
    },
    {
      id: 'backend',
      label: 'Backend Systems',
      headline: 'Structured APIs & relational data',
      description:
        'Building reliable operational systems like Abay Insurance CRM with FastAPI, SQLAlchemy, and PostgreSQL for clean business logic.',
      tags: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'REST APIs'],
    },
    {
      id: 'product',
      label: 'Purpose-Driven Apps',
      headline: 'Technology built for real life',
      description:
        'Exploring digital wellbeing (Social Unattractive), accessible Christian tech (The Word), and JavaScript frontends when products need interactive UX.',
      tags: ['JavaScript', 'React', 'Algorithm Design', 'Product Focus'],
    },
  ],
};

export const FEATURED_INTRO =
  "Here are some of the things I've been working on! From AI-powered applications and intelligent agents to backend systems, these projects reflect what I enjoy building and exploring.";

export const EXPERIENCE_INTRO =
  'My journey so far has involved building software solutions, developing AI-powered applications, and working on backend systems that solve real-world problems.';

export const EXPERIENCE = [
  {
    index: '01',
    role: 'Full-Stack Engineer',
    organization: 'Stack Solutions',
    period: 'Current',
    description:
      'Designing and developing software solutions, including AI-powered applications, backend systems, and institutional CRM and ERP platforms. Building APIs, shaping system architecture, integrating databases, and creating solutions for real business needs.',
    focus: ['Full-Stack Development', 'AI Engineering', 'Backend Systems', 'CRM & ERP'],
  },
  {
    index: '02',
    role: 'Intern',
    organization: 'Future Interns',
    period: 'Internship',
    description:
      'Gained practical experience through software development work, strengthening programming skills, exploring software engineering practices, and applying technical knowledge to development tasks.',
    focus: ['Software Development', 'Programming', 'Problem Solving'],
  },
  {
    index: '03',
    role: 'Institutional CRM & ERP Development',
    organization: 'Selected Work',
    period: 'Ongoing',
    description:
      'Designing and building CRM and ERP systems around institutional needs to organize business processes, manage information, and improve operational efficiency.',
    focus: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'API Development', 'Database Design'],
  },
];

export const PROJECTS = [
  {
    id: 'luma',
    span: 'wide',
    index: '01',
    title: 'Luma',
    subtitle: 'AI Personal Assistant',
    category: 'AI & Agents',
    diagramNodes: ['User Context', 'RAG + Memory', 'Personalized LLM'],
    tagline:
      'An AI-powered personal assistant designed to understand users, manage information, and provide personalized responses.',
    summary:
      'An AI-powered personal assistant designed to understand users, manage information, and provide personalized responses. It combines LLMs, RAG, and persistent memory to maintain context and make interactions more useful.',
    stack: ['Python', 'FastAPI', 'RAG', 'PostgreSQL'],
    githubUrl: 'https://github.com/Yafet1223/Luma',
  },
  {
    id: 'content-agent',
    span: 'narrow',
    index: '02',
    title: 'Content-Agent',
    subtitle: 'AI Content Creation Platform',
    category: 'AI & Agents',
    diagramNodes: ['Plan & Research', 'AI Agents', 'Evaluate & Refine'],
    tagline:
      'An AI-powered content creation platform designed to streamline the content development process.',
    summary:
      'An AI-powered content creation platform designed to streamline the content development process. It uses multiple AI-driven workflows for planning, research, content generation, evaluation, and refinement.',
    stack: ['Python', 'AI Agents', 'FastAPI', 'React'],
    githubUrl: 'https://github.com/Yafet1223/Content-Agent',
  },
  {
    id: 'ragdebug',
    span: 'narrow',
    index: '03',
    title: 'RagDebug',
    subtitle: 'RAG Debugging Tool',
    category: 'AI & Agents',
    diagramNodes: ['FAISS Vectors', 'BM25 Keywords', 'Pipeline Trace'],
    tagline:
      'A tool designed to make RAG systems easier to understand, debug, and improve.',
    summary:
      'A tool designed to make RAG systems easier to understand, debug, and improve. It combines vector search and keyword-based retrieval to inspect retrieval results and analyze information flow through RAG pipelines.',
    stack: ['Python', 'FAISS', 'BM25', 'PostgreSQL'],
    githubUrl: 'https://github.com/Yafet1223/RagDebug',
  },
  {
    id: 'social-unattractive',
    span: 'wide',
    index: '04',
    title: 'Social Unattractive',
    subtitle: 'Social Media Detox App',
    category: 'Apps & Product',
    diagramNodes: ['Feed Signal', 'Algo Detox', 'Intentional Time'],
    tagline:
      'A social media detox application designed to help people take control of their social media habits.',
    summary:
      'A social media detox application designed to help people take control of their social media habits. It aims to reduce excessive scrolling and addictive usage patterns by manipulating social media algorithms to make content less engaging and encourage more intentional screen time.',
    stack: ['Digital Wellbeing', 'Social Media', 'Algorithm Design'],
    githubUrl: 'https://github.com/Yafet1223/Social-Unattractive',
  },
  {
    id: 'the-word',
    span: 'wide',
    index: '05',
    title: 'The Word',
    subtitle: 'Christian Application',
    category: 'Apps & Product',
    diagramNodes: ['Scripture', 'Practical UX', 'Accessible Study'],
    tagline:
      'Making biblical content and Christian resources more accessible through thoughtful software.',
    summary:
      'A project inspired by the idea of making biblical content and Christian resources more accessible through technology. It aims to bring faith and technology together in a practical application.',
    stack: ['Software Development', 'Christian Tech'],
    githubUrl: 'https://github.com/Yafet1223/The-word',
  },
  {
    id: 'insurance-crm',
    span: 'narrow',
    index: '06',
    title: 'Insurance CRM (Abay)',
    subtitle: 'Insurance Management System',
    category: 'Backend & Data',
    diagramNodes: ['FastAPI', 'SQLAlchemy ORM', 'PostgreSQL'],
    tagline:
      'A backend-focused CRM system designed to help insurance companies manage policies, payments, and claims.',
    summary:
      'A backend-focused CRM system designed to help insurance companies manage customers, insurance products, policies, payments, and claims. It organizes essential insurance operations through structured APIs and a relational database.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
    githubUrl: 'https://github.com/Yafet1223/Abay',
  },
];

export const STACK_TIERS = [
  {
    id: 'python-ai',
    tone: 'coffee',
    badge: 'PRIMARY TOOLKIT',
    title: 'Python & AI Systems',
    subtitle: 'Where most of my engineering lives — AI agents, RAG pipelines, and intelligent apps.',
    items: ['Python', 'FastAPI', 'AI Agents', 'RAG', 'FAISS', 'BM25'],
  },
  {
    id: 'backend-infra',
    tone: 'dark',
    badge: 'BACKEND & DATA',
    title: 'APIs & Relational Systems',
    subtitle: 'Structured APIs, persistent memory, and database architecture built for reliability.',
    items: ['SQLAlchemy', 'PostgreSQL', 'REST APIs', 'Persistent Memory', 'System Architecture'],
  },
  {
    id: 'js-web',
    tone: 'mocha',
    badge: 'ADDITIONAL & PRODUCT',
    title: 'JavaScript & Product Craft',
    subtitle: 'Bringing interactive interfaces, digital wellbeing concepts, and practical tools to life.',
    items: ['JavaScript', 'React', 'Algorithm Design', 'Digital Wellbeing', 'Christian Tech'],
  },
];

export const MARQUEE_ITEMS = [
  'Python',
  'FastAPI',
  'AI Agents',
  'RAG Pipelines',
  'FAISS & BM25',
  'SQLAlchemy',
  'PostgreSQL',
  'JavaScript',
  'React',
];
