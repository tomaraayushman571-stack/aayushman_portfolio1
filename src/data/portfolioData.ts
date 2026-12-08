export interface ProjectGallerySlide {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'AI & Full-Stack' | 'Web & Product';
  year: string;
  role: string;
  stack: string[];
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  gallery?: ProjectGallerySlide[];
  architectureNote: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillItem {
  index: string;
  name: string;
  domain: string;
  description: string;
  appliedIn: string;
}

export const PROFILE = {
  name: 'Aayushman Tomar',
  shortName: 'Aayushman',
  photo: '/assets/aistudio/Professional_Studio_Headshot_b9e0b0f6.png',
  photoAlt: 'Studio portrait of Aayushman Tomar, Computer Science (AI) Student',
  headline: 'Computer Science (AI) Student building resilient web, security, and intelligent products.',
  subHeadline:
    'Computer Science [AI] Student at Vedam School of Technology · B.Tech from ADYPU · Interested in Cyber Security and Web Development.',
  bioLead:
    'I am pursuing a 4-year Computer Science [AI] Program from Vedam School of Technology with a B.Tech Degree from ADYPU. Passionate about working on real-world projects with AI and coding, I enjoy collaborating with peers, working on group projects, and exploring new and innovative technology.',
  bioGoal:
    'My goal is to become a software engineer with strong engineering fundamentals who ships impactful products across Artificial Intelligence, Cyber Security, and modern Web Development.',
  email: 'tomaraayushman571@gmail.com',
  phoneDisplay: '+91 62608 79035',
  phoneRaw: '6260879035',
  phoneHref: 'tel:+916260879035',
  linkedinDisplay: 'linkedin.com/in/aayushmantomar2807',
  linkedinUrl: 'https://www.linkedin.com/in/aayushmantomar2807',
  instagramHandle: '@iam.aayushman',
  instagramUrl: 'https://www.instagram.com/iam.aayushman/',
  education: [
    {
      period: '4-Year Program · Present',
      institution: 'Vedam School of Technology',
      program: 'Computer Science [AI] Specialization',
      focus: 'Hands-on AI engineering, algorithmic problem solving, group sprints, and product building.',
    },
    {
      period: 'Undergraduate Degree · Present',
      institution: 'Ajeenkya DY Patil University (ADYPU)',
      program: 'B.Tech in Computer Science',
      focus: 'Core software engineering, Java systems, computer networks, and cybersecurity foundations.',
    },
  ],
} as const;

export const SKILLS: SkillItem[] = [
  {
    index: '01.',
    name: 'Java',
    domain: 'Core Engineering & OOP',
    description:
      'Building structured, modular backend logic, data structures, and algorithmic utilities with clean object-oriented design.',
    appliedIn: 'Algorithmic engines, encryption helpers, and problem-solving architectures',
  },
  {
    index: '02.',
    name: 'HTML',
    domain: 'Semantic Architecture',
    description:
      'Authoring accessible, search-engine-optimized document structures with landmark semantics and clean DOM hierarchies.',
    appliedIn: 'SEO-first web platforms, accessible interfaces, and structured metadata',
  },
  {
    index: '03.',
    name: 'CSS',
    domain: 'Visual Systems & Motion',
    description:
      'Crafting responsive layouts, fluid typography scales, dark-mode contrast systems, and GPU-accelerated micro-interactions.',
    appliedIn: 'Responsive web apps, editorial grids, and interactive spatial UI layers',
  },
  {
    index: '04.',
    name: 'JavaScript',
    domain: 'Interactive Logic & Web APIs',
    description:
      'Developing reactive browser experiences, asynchronous workflows, WebGL choreography, and client-side security tools.',
    appliedIn: '3D web interfaces, network visualizers, and collaborative product tools',
  },
  {
    index: '05.',
    name: 'Teamwork',
    domain: 'Collaborative Delivery',
    description:
      'Thriving in peer programming, group project sprints, clear technical communication, and constructive code reviews.',
    appliedIn: 'Cross-functional student cohorts, hackathons, and multi-contributor builds',
  },
  {
    index: '06.',
    name: 'Design',
    domain: 'Product & Interface Craft',
    description:
      'Balancing visual restraint, clear information hierarchy, and intuitive user flows so technical tools feel effortless.',
    appliedIn: 'End-to-end UI systems, wireframing, and interactive product prototypes',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'auteur-fork',
    index: '01',
    title: 'AuteurFork',
    subtitle: 'AI Counterfactual Story Studio & Creator-Mind Analyzer',
    category: 'AI & Full-Stack',
    year: '2026',
    role: 'Full-Stack AI & Product Engineer',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js / Express',
      'Firebase (Auth & Firestore)',
      'Gemini Multimodal API',
      'Vercel',
    ],
    summary:
      'A responsive desktop and mobile AI studio that explores authentic counterfactual story timelines for any movie, anime, web series, manga, or novel—thinking like the original writer or director instead of guessing at random.',
    challenge:
      'Ever finished a movie, anime, web series, or novel and wondered: "What if that one character had made a different choice?" Most fan theories guess at random and ignore the creator’s moral traps, pacing cadence, and thematic obsessions.',
    solution:
      'Built an end-to-end multimodal narrative workbench where users enter any published work—or upload their own video episode, movie clip, audio, or script file—research the original creator’s storytelling mind, and fork decisive turning points into author-faithful alternate timelines.',
    highlights: [
      'Whole-Story Breakdown: Enter any movie, series, anime, manga, or novel—or upload a video episode, movie clip, audio, or script file directly from your device.',
      'Author-Mind Analysis: Researches the creator’s previous works, recurring motifs, pacing style, character philosophy, and ending tendencies to understand how they think.',
      'Counterfactual What-If Studio: Pick any turning point (or jump directly to a timestamp in an uploaded episode), alter a choice or incident, and trace the ripple effect, causal butterfly chain, and full alternate continuation in literary prose, screenplay format, or an act outline.',
      'Cross-Device Sync: Built with Google Sign-In and Firebase Firestore persistence so analyzed stories and alternate timelines stay synced seamlessly across mobile and desktop.',
    ],
    image: '/assets/aistudio/Screenshot_2026-11-20_at_7.11.03_PM_bd454ceb.png',
    imageAlt:
      'AuteurFork studio landing page showing story input for movies, series, anime, manga, novels, and file uploads',
    gallery: [
      {
        src: '/assets/aistudio/Screenshot_2026-11-20_at_7.11.03_PM_bd454ceb.png',
        alt: 'AuteurFork Analyze Story studio interface with title entry and episode file upload',
        caption: '01 · Feed the Story & Multimodal Upload',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-11-20_at_7.11.27_PM_2e5e7daa.png',
        alt: 'AuteurFork Whole Story Architecture and Key Characters & Fatal Flaws breakdown',
        caption: '02 · Whole-Story Architecture & Character Flaws',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-11-20_at_7.11.45_PM_366ca3ad.png',
        alt: 'AuteurFork Author Cognitive Dossier and Decisive Turning Points view with Fork from This Moment controls',
        caption: '03 · Author-Mind Dossier & Decisive Turning Points',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-11-20_at_7.12.49_PM_4079d097.png',
        alt: 'AuteurFork Saved Story Archive with cross-device Google Sign-In cloud sync',
        caption: '04 · Saved Story Archive & Cross-Device Sync',
      },
    ],
    architectureNote:
      'React + TypeScript SPA backed by Node.js/Express and Gemini Multimodal API with Search grounding for creator-mind research, paired with Firebase Authentication & Firestore for cross-device timeline sync and deployed on Vercel.',
    liveUrl: 'https://what-iif.vercel.app',
    githubUrl: 'https://github.com/tomaraayushman571-stack/What_iif',
  },
];

