import type {
  Certificate,
  CertificateCategory,
  CompetencyGroup,
  EducationEntry,
  ExperienceEntry,
  FilterValue,
  NavItem,
  Profile,
  Project,
  ProjectCategory,
} from '../types/portfolio';

/* -------------------------------------------------------------------------- */
/*  Canonical links                                                           */
/* -------------------------------------------------------------------------- */

const EMAIL = 'ferdinanhottua24@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/ferdinan-hottua-sinaga-b7828140b';
const CV_LOCAL_URL = '/assets/cv/Ferdinan-Hottua-Sinaga-CV.pdf';
const CV_DRIVE_URL = 'https://drive.google.com/file/d/1iVN0ia-UpYQvdfb14IPUed4QEq1UCYgn/view?usp=sharing';

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

export const NAV_ITEMS: NavItem[] = [
  { id: 'profile', label: 'Profile', index: '01' },
  { id: 'expertise', label: 'Expertise', index: '02' },
  { id: 'experience', label: 'Experience', index: '03' },
  { id: 'projects', label: 'Projects', index: '04' },
  { id: 'certificates', label: 'Certificates', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
];

/* -------------------------------------------------------------------------- */
/*  Profile                                                                   */
/* -------------------------------------------------------------------------- */

export const PROFILE: Profile = {
  name: 'Ferdinan Hottua Sinaga',
  shortName: 'Ferdinan',
  initials: 'FS',
  title: 'Logical Programming, Junior Developer & AI Prompting Enthusiast',
  discipline: 'Logical Programming · Junior Web Development · UI/UX · AI Prompting',
  availability: 'Based in Bandung · Open to internships, junior developer roles & collaboration',
  location: 'Bandung, West Java, Indonesia',
  email: EMAIL,
  executiveSummary:
    'A software engineering student at SMK Yadika Soreang in Bandung, focused on logical programming, junior software development, UI/UX, and structured AI prompting. I learn by building — from an IoT-based automated gathering area to user-first web experiences.',
  biography: [
    'Ferdinan Hottua Sinaga is a software engineering vocational student at SMK Yadika Soreang (2024–present), based in Bandung, West Java, Indonesia. He focuses on logical programming, junior software development, UI/UX, and applied IoT, with a growing interest in structured AI prompting.',
    'His learning combines school foundations with industry-facing experiences: a 6-month Industry Class Program at NEXT IT and a 4-month internship at tokoweb.co. Through the ZMind web project, he helped lead a team to 1st Place in UI/UX at FUSE POLMAN 2025, and he was named a Quarter Finalist in Web Development at JHIC 2026.',
    'He enjoys working in teams, explaining technical ideas clearly, and turning concepts into tangible prototypes. His project work includes IoT SAGA (Smart Automated Gathering Area), which explores how IoT concepts and software logic can automate a multipurpose room with a floor that adapts to different room functions.',
  ],
  photoPresets: [
    {
      id: 'portrait',
      label: 'Portrait',
      url: '/assets/profile/ferdinan-profile.jpg',
      alt: 'Portrait of Ferdinan Hottua Sinaga wearing a navy school uniform',
    },
  ],
  stats: [
    { value: '6 mos', label: 'NEXT IT Industry Class Program' },
    { value: '4 mos', label: 'tokoweb.co internship' },
    { value: '1st', label: 'FUSE POLMAN 2025 · UI/UX' },
    { value: '6', label: 'Certificates & training records' },
  ],
  particularities: [
    { label: 'Place & Date of Birth', value: 'Bandung, 24 November 2008', icon: 'cake' },
    { label: 'Nationality', value: 'Indonesian', icon: 'flag' },
    { label: 'Domicile', value: 'Bandung, West Java, Indonesia', icon: 'map-pin' },
    { label: 'Languages', value: 'Bahasa Indonesia (Native), English', icon: 'languages' },
    { label: 'Email', value: EMAIL, icon: 'mail' },
    {
      label: 'Professional Network',
      value: 'linkedin.com/in/ferdinan-hottua-sinaga-b7828140b',
      icon: 'globe',
    },
  ],
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: '/in/ferdinan-hottua-sinaga-b7828140b',
      href: LINKEDIN_URL,
      icon: 'linkedin',
    },
    {
      id: 'email',
      label: 'Email',
      handle: EMAIL,
      href: `mailto:${EMAIL}`,
      icon: 'mail',
    },
  ],
  cvUrl: CV_LOCAL_URL,
  cvDriveUrl: CV_DRIVE_URL,
  linkedinUrl: LINKEDIN_URL,
};

/* -------------------------------------------------------------------------- */
/*  Education                                                                 */
/* -------------------------------------------------------------------------- */

export const EDUCATION: EducationEntry[] = [
  {
    id: 'edu-smk-yadika',
    degree: 'Software Engineering (Rekayasa Perangkat Lunak)',
    concentration: 'Vocational High School · PPLG / RPL',
    institution: 'SMK Yadika Soreang',
    location: 'Bandung, West Java, Indonesia',
    period: '2024 — Present',
    description:
      'Vocational software engineering track combining programming logic, web development, UI/UX, and applied IoT projects.',
  },
  {
    id: 'edu-next-it',
    degree: 'Industry Class Program',
    concentration: 'Industry Class Training · 6 Months',
    institution: 'NEXT IT',
    period: '6 Months',
    description:
      'A 6-month industry class track focused on structured programming logic, software engineering fundamentals, and practical development workflows.',
  },
];

/* -------------------------------------------------------------------------- */
/*  Focus areas / competencies                                                */
/* -------------------------------------------------------------------------- */

export const COMPETENCIES: CompetencyGroup[] = [
  {
    id: 'comp-logic',
    title: 'Logical Programming & Software Fundamentals',
    description:
      'Building the habit of breaking problems into clear steps, writing structured code, and using version control to track and collaborate on work.',
    icon: 'code',
    level: 'Developing',
    proficiency: 72,
    skills: ['Programming Logic', 'HTML5', 'CSS3', 'JavaScript (ES6)', 'Git & GitHub'],
  },
  {
    id: 'comp-web',
    title: 'Junior Web Development',
    description:
      'Exploring front-end web development with semantic HTML, modern CSS, JavaScript, and a foundational understanding of Vue.js.',
    icon: 'layout',
    level: 'Developing',
    proficiency: 68,
    skills: ['Responsive Layouts', 'Front-End Basics', 'Vue.js (Basic)', 'Web Workflows'],
  },
  {
    id: 'comp-uiux',
    title: 'UI/UX Design Fundamentals',
    description:
      'Approaching interfaces from the user’s point of view — shaping concepts, structuring information, and presenting design decisions clearly.',
    icon: 'palette',
    level: 'Proficient',
    proficiency: 80,
    skills: ['User-Centered Thinking', 'Interface Concepts', 'Design Presentation', 'Team Collaboration'],
  },
  {
    id: 'comp-iot-ai',
    title: 'Applied IoT & Structured AI Prompting',
    description:
      'Connecting software logic to physical automation through IoT concepts, while using AI prompting deliberately as a learning and productivity aid.',
    icon: 'cpu',
    level: 'Developing',
    proficiency: 66,
    skills: ['IoT Concepts', 'Automation Logic', 'AI Prompt Engineering', 'AI-Assisted Learning'],
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience & milestones                                                   */
/* -------------------------------------------------------------------------- */

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'exp-next-it',
    title: 'Industry Class Program',
    organization: 'NEXT IT',
    entryType: 'Industry Class Training',
    period: '6 Months',
    summary:
      '6-month industry class track focused on structured programming logic, software engineering fundamentals, and practical development workflows',
    highlights: [
      'Completed a six-month industry class format alongside school studies.',
      'Built foundations in structured programming logic and software engineering fundamentals.',
      'Practised development workflows in an industry-oriented learning environment.',
    ],
    focusAreas: ['Structured Programming Logic', 'Software Engineering Fundamentals', 'Development Workflows'],
    current: false,
  },
  {
    id: 'exp-tokoweb',
    title: 'Internship',
    organization: 'tokoweb.co',
    entryType: 'Internship Experience',
    period: '4 Months',
    summary:
      '4-month internship working on web development tasks and hands-on team workflows',
    highlights: [
      'Contributed to web development tasks during a four-month internship.',
      'Worked through hands-on team workflows and day-to-day collaboration.',
      'Connected school-level web development skills with practical delivery habits.',
    ],
    focusAreas: ['Web Development', 'Team Collaboration', 'Practical Workflows'],
    current: false,
  },
  {
    id: 'exp-fuse-2025',
    title: '1st Place & Finalist (UI/UX)',
    organization: 'FUSE POLMAN 2025',
    entryType: 'Competition Achievement',
    period: '2025',
    location: 'Politeknik Manufaktur Bandung',
    summary:
      'Awarded 1st Place in the UI/UX competition for high school and vocational students at FUSE POLMAN 2025.',
    highlights: [
      'Juara 1 lomba UI/UX tingkat SMA/SMK pada rangkaian acara FUSE 2025.',
      'Held at Politeknik Manufaktur Bandung and presented by its Director.',
      'The award is linked to the ZMind web-based TKA learning project, where Ferdinan served as team leader.',
    ],
    focusAreas: ['UI/UX Design', 'Creative Problem Solving', 'Team Leadership'],
    current: false,
    link: {
      label: 'View FUSE 2025 certificate',
      href: '/assets/certificates/fuse-2025-1st-place.pdf',
    },
  },
  {
    id: 'exp-jhic-2026',
    title: 'Quarter Finalist',
    organization: 'JHIC 2026',
    entryType: 'Competition Achievement',
    period: '2026',
    summary:
      'Selected as a Quarter Finalist in the Web Development branch of Jagoan Hosting Innovation Competition (JHIC) 2026.',
    highlights: [
      'Reached the Quarter Finalist stage of Jagoan Hosting Innovation Competition (JHIC) 2026.',
      'Competed in the Web Development branch.',
      'Certificate issued on 12 September 2026 by PT Jagoan Hosting Indonesia.',
    ],
    focusAreas: ['Web Development', 'Competitive Problem Solving'],
    current: false,
    link: {
      label: 'View JHIC 2026 certificate',
      href: '/assets/certificates/jhic-quarter-finalist.pdf',
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Selected projects                                                         */
/* -------------------------------------------------------------------------- */

export const PROJECT_CATEGORIES: ProjectCategory[] = ['IoT & Automation', 'Web & UI/UX'];

export const PROJECT_FILTERS: FilterValue<ProjectCategory>[] = ['All', ...PROJECT_CATEGORIES];

export const PROJECTS: Project[] = [
  {
    id: 'proj-iot-saga',
    title: 'IoT SAGA — Smart Automated Gathering Area',
    projectType: 'Featured Project',
    category: 'IoT & Automation',
    role: 'Team Leader',
    icon: 'iot',
    featured: true,
    summary:
      'Smart automated gathering area project integrating IoT concepts and software logic for automated environment handling',
    context:
      'IoT SAGA (Smart Automated Gathering Area) explores an automated multipurpose room with a floor that can adjust to the room’s function. The project brings together IoT concepts, software logic, and spatial thinking to improve how a shared environment adapts to different needs.',
    highlights: [
      'Developed the IoT system concept for an automated multipurpose room with a floor that dynamically adjusts to the room’s function.',
      'Led team coordination and conceptual development aimed at improving space-use efficiency.',
      'Combined hardware-oriented IoT thinking with software logic for automated environment handling.',
    ],
    outcome:
      'A practical project exploration of how IoT and software logic can make a shared room more adaptable — with a public demo linked from the project.',
    tags: ['IoT Concepts', 'Automation Logic', 'Software Logic', 'Multipurpose Space Design'],
    links: [{ label: 'Open project demo', href: 'https://s.id/DEMO-SAGA' }],
  },
  {
    id: 'proj-zmind',
    title: 'ZMind Web Project',
    projectType: 'UI/UX & Web Project',
    category: 'Web & UI/UX',
    year: '2025',
    role: 'Team Leader',
    icon: 'web',
    featured: false,
    summary:
      'A web-based Academic Potential Test (TKA) learning application concept, developed by a student team led by Ferdinan and recognised with 1st Place in UI/UX at FUSE POLMAN 2025.',
    context:
      'ZMind was developed as a web-based TKA learning application. As team leader, Ferdinan coordinated the team, distributed tasks, and took responsibility for presenting the final project.',
    highlights: [
      'Developed the concept for a web-based Academic Potential Test (TKA) learning application.',
      'Led team coordination, distributed tasks, and presented the final project.',
      'Awarded 1st Place in UI/UX Designer, High School Category, at FUSE POLMAN 2025.',
    ],
    outcome:
      'Recognised with 1st Place in UI/UX at FUSE POLMAN 2025, with the final project presented by the team leader.',
    tags: ['UI/UX Design', 'Web Development', 'HTML5', 'CSS3', 'JavaScript (ES6)'],
    links: [{ label: 'Open project link', href: 'https://s.id/ZMIND-Kuda-Catur-Team' }],
  },
];

/* -------------------------------------------------------------------------- */
/*  Certificates & training records                                           */
/* -------------------------------------------------------------------------- */

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'Competition & Achievement',
  'Programming & Training',
  'AI & Digital Skills',
  'Webinar & Seminar',
];

export const CERTIFICATE_FILTERS: FilterValue<CertificateCategory>[] = [
  'All',
  ...CERTIFICATE_CATEGORIES,
];

/** Seeded into localStorage the first time the visitor opens the application. */
export const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-fuse-2025',
    title: 'FUSE 2025 — 1st Place Winner (UI/UX)',
    issuer: 'Politeknik Manufaktur Bandung',
    issueDate: '2025',
    expiryDate: '',
    credentialId: '',
    category: 'Competition & Achievement',
    description:
      '1st Place in the UI/UX competition for high school and vocational students at FUSE POLMAN 2025, held at Politeknik Manufaktur Bandung.',
    skills: ['UI/UX Design', 'Creative Problem Solving', 'Team Leadership'],
    previewNotes: [
      'Awarded Juara 1 in the UI/UX competition (SMA/SMK level) at FUSE 2025.',
      'Presented by Politeknik Manufaktur Bandung; the certificate names Ferdinan Hottua Sinaga as the recipient.',
      'The award is tied to the ZMind web-based TKA learning project, where Ferdinan served as team leader.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1Gk8y5F3e1J9MgbIqTlYsEKlDl4VdpLLE/view?usp=sharing',
    assetUrl: '/assets/certificates/fuse-2025-1st-place.pdf',
    previewUrl: '/assets/certificates/fuse-2025-1st-place-preview.png',
    assetType: 'pdf',
  },
  {
    id: 'cert-jhic-2026',
    title: 'JHIC 2026 — Quarter Finalist',
    issuer: 'PT Jagoan Hosting Indonesia',
    issueDate: '2026-09-12',
    expiryDate: '',
    credentialId: '',
    category: 'Competition & Achievement',
    description:
      'Quarter Finalist in the Web Development branch of Jagoan Hosting Innovation Competition (JHIC) 2026.',
    skills: ['Web Development', 'Competitive Problem Solving'],
    previewNotes: [
      'Certificate issued on 12 September 2026 by PT Jagoan Hosting Indonesia.',
      'Competition: Jagoan Hosting Innovation Competition (JHIC) 2026.',
      'Branch: Web Development.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1dE7goqfEXYgIhtKNk4zboVFzVnPc1Ijj/view?usp=sharing',
    assetUrl: '/assets/certificates/jhic-quarter-finalist.pdf',
    previewUrl: '/assets/certificates/jhic-quarter-finalist-preview.png',
    assetType: 'pdf',
  },
  {
    id: 'cert-coding-camp',
    title: 'Coding Camp',
    issuer: 'RevoU',
    issueDate: '2026-05-15',
    expiryDate: '',
    credentialId: 'CCSE-110526-01-1-00057',
    category: 'Programming & Training',
    description:
      'Certificate of attendance for Coding Camp: Intro to Software Engineering, a 1-week certified online course offered by RevoU.',
    skills: ['Software Engineering Fundamentals', 'Online Learning'],
    previewNotes: [
      'Course: Intro to Software Engineering — a 1-week certified online course offered by RevoU.',
      'Issued on 15 May 2026.',
      'Verified by RevoU with certificate number CCSE-110526-01-1-00057.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1EMwtuscJfABUFmk9DuWxi0oOTaiW42WG/view?usp=sharing',
    assetUrl: '/assets/certificates/coding-camp.pdf',
    previewUrl: '/assets/certificates/coding-camp-preview.png',
    assetType: 'pdf',
  },
  {
    id: 'cert-digital-skill-ai',
    title: 'Digital Skill & AI Training Program',
    issuer: 'Save the Children Indonesia x RevoU',
    issueDate: '2026-09-24',
    expiryDate: '',
    credentialId: 'RVCT/STC-S2S/C01-00422',
    category: 'AI & Digital Skills',
    description:
      'Certificate of Completion for the Digital Skill & AI Training Program, delivered by Save the Children Indonesia and RevoU from 25 to 27 July 2026.',
    skills: ['AI-Assisted CV Writing', 'AI Action Planning', 'Digital Skills'],
    previewNotes: [
      'Completed with Grade A and a final score of 91 out of 200.',
      'Program dates: 25–27 July 2026; certificate issued 24 September 2026.',
      'Certificate number: RVCT/STC-S2S/C01-00422.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1xHQYKEKorRXsNNzx6HMvsZKG8wOupkxd/view?usp=sharing',
    assetUrl: '/assets/certificates/digital-skill-ai-training.pdf',
    previewUrl: '/assets/certificates/digital-skill-ai-training-preview.png',
    assetType: 'pdf',
  },
  {
    id: 'cert-tka-webinar',
    title: 'TKA Webinar',
    issuer: 'PT Simbus Generasi Unggul',
    issueDate: 'October 2026',
    expiryDate: '',
    credentialId: '',
    category: 'Webinar & Seminar',
    description:
      'Certificate of appreciation as a participant in the webinar “From Zero to Ready: Persiapan Maksimal TKA 2026”, held via Zoom Cloud Meeting in October 2026.',
    skills: ['TKA Preparation', 'Webinar Participation'],
    previewNotes: [
      'Participated as a webinar attendee.',
      'Webinar: “From Zero to Ready: Persiapan Maksimal TKA 2026” via Zoom Cloud Meeting.',
      'Organised by PT Simbus Generasi Unggul in October 2026.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1mhut2XE5h8kUOjjlzsLeXp0E0NxqJf-d/view?usp=sharing',
    assetUrl: '/assets/certificates/tka-webinar.pdf',
    previewUrl: '/assets/certificates/tka-webinar-preview.png',
    assetType: 'pdf',
  },
  {
    id: 'cert-ihss-11',
    title: '11th IHSS — Certificate of Participation',
    issuer: "11th International High School Students' Photo Festival Exchange 2026",
    issueDate: '2026',
    expiryDate: '',
    credentialId: '',
    category: 'Competition & Achievement',
    description:
      'Certificate of Participation for taking part in the Qualifier of the 11th International High School Students’ Photo Festival Exchange 2026 (Higashikawa Youth Fest.) with the SMK Yadika Soreang team.',
    skills: ['Photography', 'Creative Expression', 'Team Participation'],
    previewNotes: [
      'Presented to the SMK Yadika Soreang student team, including Ferdinan Hottua Sinaga.',
      'Event: 11th International High School Students’ Photo Festival Exchange 2026 — Higashikawa Youth Fest.',
      'Awarded for participation in the qualifier round.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1YTIEJdbSoCfywFxJ6EBFJWaAbfk_sk1o/view?usp=sharing',
    assetUrl: '/assets/certificates/ihss-11-participation.pdf',
    previewUrl: '/assets/certificates/ihss-11-participation-preview.png',
    assetType: 'pdf',
  },
];

/** LocalStorage keys used across the application. */
export const STORAGE_KEYS = {
  certificates: 'ferdinan-portfolio:certificates:v1',
  photo: 'ferdinan-portfolio:photo:v1',
} as const;
