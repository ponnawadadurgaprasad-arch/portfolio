/**
 * Single source of truth for Ponnawada Durga Prasad's portfolio.
 * Replace placeholder links (GitHub, LinkedIn, projects) and swap public/resume.pdf
 * whenever you are ready to publish your updated details.
 */

export const PROFILE = {
  name: 'Ponnawada Durga Prasad',
  firstName: 'Ponnawada',
  highlightName: 'Durga Prasad',
  initials: 'PDP',
  photo: `${import.meta.env.BASE_URL}profile.jpg`,
  photoAlt: 'Portrait of Ponnawada Durga Prasad',
  title: 'B.Tech AI & Data Science Student',
  tagline: 'Aspiring Data Scientist',
  rotatingRoles: [
    'AI & Data Science Student',
    'Aspiring Data Scientist',
    'Python · SQL · Machine Learning',
  ],
  location: 'Nellore, Andhra Pradesh',
  email: 'ponnawadaduragprasad@gmail.com',
  phone: '7093609896',
  phoneHref: '+917093609896',
  careerGoal: 'Entry-level Data Scientist / Internship',
  about:
    'I am a B.Tech student specializing in Artificial Intelligence and Data Science. I have knowledge of Python, SQL and Machine Learning. I am passionate about learning new technologies, analyzing data and developing solutions to real-world problems.',
  languages: ['Telugu', 'English'],
  resume: {
    fileName: 'Ponnawada_Durga_Prasad_Resume.pdf',
    path: `${import.meta.env.BASE_URL}resume.pdf`,
    note: 'Placeholder PDF generated with your verified resume details. Replace public/resume.pdf with your final resume anytime.',
  },
  socials: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/your-username',
      handle: 'github.com/your-username',
      isPlaceholder: true,
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/your-profile',
      handle: 'linkedin.com/in/your-profile',
      isPlaceholder: true,
    },
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'internship', label: 'Internship' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech — Artificial Intelligence & Data Science',
    institution: 'NBKR Institute of Science and Technology',
    location: 'Nellore District',
    period: 'Expected 2027',
    scoreLabel: 'CGPA',
    scoreValue: '7.0 CGPA',
    status: 'Pursuing',
    accent: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'Sai Co-operative Junior College',
    location: '',
    period: '2023',
    scoreLabel: 'Percentage',
    scoreValue: '65%',
    status: 'Completed',
    accent: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'ssc',
    degree: 'SSC (Secondary School Certificate)',
    institution: 'Sri Siva Sivani (E.M) School',
    location: '',
    period: '2021',
    scoreLabel: '',
    scoreValue: '',
    status: 'Completed',
    accent: 'from-indigo-500 to-purple-500',
  },
];

// Note: Intentionally excludes fabricated proficiency percentages or unverified library claims.
export const SKILLS = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    icon: 'Code2',
    summary: 'Core language for data analysis, logical problem-solving, and AI/ML exploration.',
    focus: 'Scripting & Problem Solving',
    gradient: 'from-cyan-400 via-sky-400 to-blue-500',
    glow: 'group-hover:shadow-cyan-500/20',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Data Querying',
    icon: 'Database',
    summary: 'Working with structured data, querying relational datasets, and extracting insights.',
    focus: 'Structured Data & Queries',
    gradient: 'from-blue-400 via-indigo-400 to-purple-500',
    glow: 'group-hover:shadow-blue-500/20',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'Core Discipline',
    icon: 'BrainCircuit',
    summary: 'Applying algorithmic learning concepts to uncover patterns and support predictions.',
    focus: 'Model-Driven Insights',
    gradient: 'from-purple-400 via-violet-400 to-cyan-400',
    glow: 'group-hover:shadow-purple-500/20',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'Specialization',
    icon: 'Sparkles',
    summary: 'Academic specialization focused on intelligent systems and real-world automation.',
    focus: 'B.Tech Specialization',
    gradient: 'from-cyan-300 via-blue-400 to-purple-500',
    glow: 'group-hover:shadow-cyan-400/20',
  },
  {
    id: 'ds',
    name: 'Data Science',
    category: 'Specialization',
    icon: 'BarChart3',
    summary: 'Analyzing datasets end-to-end to turn raw information into practical solutions.',
    focus: 'Analysis & Interpretation',
    gradient: 'from-sky-400 via-purple-400 to-fuchsia-500',
    glow: 'group-hover:shadow-indigo-500/20',
  },
];

export const INTERNSHIPS = [
  {
    id: 'codtech-2026',
    role: 'Full Stack Web Development Intern',
    company: 'Codtech IT Solutions Private Limited',
    location: 'Hyderabad',
    period: '26 May 2026 – 21 July 2026',
    duration: '8 Weeks',
    status: 'Successfully Completed',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel-psosm-2026',
    provider: 'NPTEL Certification',
    title: 'Privacy and Security in Online Social Media',
    institution: 'IIIT Hyderabad',
    duration: '12 Weeks',
    period: 'July – October 2026',
    // Optional: set verifyUrl when you add your official NPTEL verification link.
    verifyUrl: '',
  },
];

/**
 * Intentionally structured as clearly marked placeholder slots.
 * Replace each object with your real projects, descriptions, tech stacks, and GitHub URLs.
 */
export const PROJECTS = [
  {
    id: 'project-slot-1',
    slot: '01',
    title: 'Project Slot 01 — Coming Soon',
    category: 'AI & Data Science',
    description:
      'Placeholder card reserved for your future AI, Machine Learning, or Data Science project. Edit src/data/portfolio.js to add your real project summary and outcomes.',
    tags: ['Python', 'Data Science', 'Placeholder'],
    githubUrl: 'https://github.com/your-username/project-1',
    liveUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'project-slot-2',
    slot: '02',
    title: 'Project Slot 02 — Coming Soon',
    category: 'SQL & Analytics',
    description:
      'Placeholder card reserved for an upcoming data analysis or SQL project. Update this card with your repository link, dataset overview, and key learnings.',
    tags: ['SQL', 'Analytics', 'Placeholder'],
    githubUrl: 'https://github.com/your-username/project-2',
    liveUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'project-slot-3',
    slot: '03',
    title: 'Project Slot 03 — Coming Soon',
    category: 'Machine Learning',
    description:
      'Placeholder card reserved for a Machine Learning or web application project. Add screenshots, demo URL, and source code link once ready.',
    tags: ['Machine Learning', 'Web App', 'Placeholder'],
    githubUrl: 'https://github.com/your-username/project-3',
    liveUrl: '',
    isPlaceholder: true,
  },
];
