
export type Category =
  | 'Websites'
  | 'Artificial Intelligence'
  | 'Electronics'
  | 'Creative Projects';

export type ProjectTheme =
  | 'cobalt'
  | 'copper'
  | 'violet'
  | 'emerald'
  | 'rose'
  | 'gold';

export const categories: Category[] = [
  'Websites',
  'Artificial Intelligence',
  'Electronics',
  'Creative Projects',
];

export interface Project {
  id: string;
  title: string;
  summary: string;
  details: string;
  tech: string[];
  category: Category;
  status: string;
  art: 'records' | 'rfid' | 'compass' | 'bloom' | 'open';
  theme: ProjectTheme;
  image?: string;
  github?: string;
  demo?: string;
  external?: string;
  externalLabel?: string;
}

export const projects: Project[] = [
  {
    id: 'student-analyzer',
    title: 'Student Performance Analyzer',
    image: '/projects/student-performance-analyzer.webp',
    category: 'Websites',
    art: 'records',
    theme: 'cobalt',
    status: 'Completed',
    summary:
      'A student records and performance management system developed using programming and database concepts.',
    details:
      'Initially developed using Python and SQL, the project was later converted to C. It explores student record management, structured data handling, and the implementation of programming concepts in a practical application.',
    tech: ['C', 'Python', 'SQL'],
  },
  {
    id: 'rfid-attendance',
    title: 'RFID Smart Attendance System',
    image: '/projects/rfid-smart-attendance-system.webp',
    category: 'Electronics',
    art: 'rfid',
    theme: 'copper',
    status: 'Completed',
    summary:
      'An RFID-based attendance system that identifies registered cards and displays attendance responses on an LCD.',
    details:
      'Built around an Arduino UNO and an RC522 RFID reader, the system reads an RFID card identifier, processes it through the microcontroller, and displays the response on an LCD1602. The project explores embedded systems, hardware interfacing, and RFID-based identification.',
    tech: ['Arduino UNO R3', 'RC522 RFID Reader', 'LCD1602', 'Embedded C'],
  },
  {
    id: 'skillswap-locker',
    title: 'SkillSwap Locker',
    image: '/projects/skillswap-locker.webp',
    category: 'Websites',
    art: 'open',
    theme: 'violet',
    status: 'Deployed',
    summary:
      'A peer-to-peer skill exchange platform connecting people who want to learn with people willing to teach.',
    details:
      'An independently developed platform designed around collaborative learning and skill exchange. Users can explore skills, discover potential learning partners, arrange learning sessions, exchange feedback, and build skill profiles. The project brings together frontend development, database management, authentication, and deployment.',
    tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Supabase', 'NextAuth.js'],
    github: 'https://github.com/IndiaAI-Pulse/Skillswap-Locker',
    demo: 'https://skillswap-locker.vercel.app/',
  },
  {
    id: 'indiaai-pulse',
    title: 'IndiaAI Pulse',
    image: '/projects/indiaai-pulse.webp',
    category: 'Artificial Intelligence',
    art: 'open',
    theme: 'emerald',
    status: 'Returning January 2027',
    summary:
      'An independent initiative exploring artificial intelligence developments, innovations, and solutions emerging from India.',
    details:
      'Founded in July 2025, IndiaAI Pulse focuses on researching, analysing, and communicating developments in India’s AI ecosystem. The initiative has evolved through multiple editorial approaches, including audience engagement analysis and content strategy refinement. It is currently being restructured for its next chapter in January 2027.',
    tech: ['AI Research', 'Technology Communication', 'Content Strategy', 'Canva', 'Kaggle'],
    demo: 'https://www.linkedin.com/company/indiaai-pulse/posts/?viewAsMember=true',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    image: '/projects/portfolio-website.webp',
    category: 'Websites',
    art: 'bloom',
    theme: 'rose',
    status: 'Deployed',
    summary:
      'A personal digital space bringing together technical projects, experiences, writing, and creative pursuits.',
    details:
      'I envisioned this portfolio as a space to bring together the different sides of my interests, from technology and problem-solving to creativity and writing. It reflects my journey, the ideas I explore, the projects I pursue, and the skills I continue to develop along the way.',
    tech: ['React', 'TypeScript', 'CSS', 'Canvas', 'Vite'],
  },
  {
    id: 'the-song-of-unmaking',
    title: 'The Song of Unmaking',
    image: '/projects/song-of-unmaking.webp',
    category: 'Creative Projects',
    art: 'open',
    theme: 'gold',
    status: 'In Progress',
    summary:
      'An unpublished poetry anthology exploring memory, love, loss, identity, and the transformations that shape the human experience.',
    details:
      'A completed manuscript structured around five interconnected arcs: The Becoming, The Breaking, The Rage, The Ghost Phase, and The Knowing. Through a collection of 40 poems, the anthology explores emotional transformation, personal identity, absence, and the complexities of being human. The manuscript is complete and the work is undergoing refinements for publishing.',
    tech: ['Creative Writing', 'Poetry', 'Literature'],
  },
];
