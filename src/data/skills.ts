/* Add a `level` only when you want to state one. */
export interface Skill {
  name: string;
  note: string;
  level?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  summary: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    summary: 'The languages and foundations I use to understand problems, write code and build software.',
    skills: [
      {
        name: 'Python',
        note: 'Using Python to develop programming logic, write scripts, work with data and build practical project solutions.',
      },
      {
        name: 'C',
        note: 'Applying structured programming, core computational concepts and problem-solving techniques while developing an understanding of how programs work.',
      },
      {
        name: 'JavaScript',
        note: 'Learning to use JavaScript to bring websites to life through interactive elements, dynamic content, event handling and application logic.',
        level: 'Learning',
      },
      {
        name: 'TypeScript',
        note: 'Learning typed JavaScript, including type definitions and interfaces, to write more structured, predictable and maintainable application code.',
        level: 'Learning',
      },
      {
        name: 'SQL',
        note: 'Working with relational databases through queries, data retrieval, organisation and manipulation of structured information.',
      },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    summary: 'Designing and developing interactive digital experiences, from their visual structure to their underlying functionality.',
    skills: [
      {
        name: 'HTML',
        note: 'Structuring web pages with semantic elements, organised content and accessible document layouts.',
      },
      {
        name: 'CSS',
        note: 'Creating visual interfaces through layouts, typography, colour, animations and responsive styling across different screen sizes.',
      },
      {
        name: 'React',
        note: 'Learning component-based development, reusable UI structures, props, state and interactive interfaces using React.',
        level: 'Learning',
      },
      {
        name: 'Next.js',
        note: 'Exploring the React framework and its approach to building structured web applications, routing and full-stack experiences.',
        level: 'Learning',
      },
      {
        name: 'Frontend development',
        note: 'Learning to bring designs to life through responsive layouts, reusable components, interactive behaviour and thoughtful user experiences.',
        level: 'Learning',
      },
      {
        name: 'Backend development',
        note: 'Developing an understanding of server-side logic, application architecture, authentication and how the backend supports frontend experiences.',
        level: 'Learning',
      },
      {
        name: 'APIs',
        note: 'Understanding how applications exchange information through API requests, responses and integration with external services.',
        level: 'Learning',
      },
      {
        name: 'Databases',
        note: 'Understanding how application data is structured, stored, organised and retrieved, including the role of databases in software systems.',
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    summary: 'The platforms and tools that support my coding, collaboration, design and deployment workflow.',
    skills: [
      {
        name: 'Git',
        note: 'Using version control to track code changes, manage development progress and maintain organised project histories.',
      },
      {
        name: 'GitHub',
        note: 'Managing code repositories, maintaining project documentation and sharing development work through collaborative version control.',
      },
      {
        name: 'VS Code',
        note: 'Using a versatile code editor to write, organise, debug and manage projects across different programming languages.',
      },
      {
        name: 'Vercel',
        note: 'Deploying web projects and managing their hosting workflow to make applications accessible online.',
      },
      {
        name: 'Supabase',
        note: 'Exploring backend services, database integration and tools that support data-driven application development.',
      },
      {
        name: 'Canva',
        note: 'Creating digital graphics and visual content using layout, typography, colour and design principles.',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Emerging Technology',
    summary: 'Understanding artificial intelligence, following emerging developments and exploring how technology can solve real-world problems.',
    skills: [
      {
        name: 'Artificial Intelligence',
        note: 'Building an understanding of AI concepts, applications and the ways intelligent systems are shaping different industries.',
      },
      {
        name: 'Prompt Engineering',
        note: 'Designing, testing and refining prompts to communicate more effectively with AI systems and obtain useful, context-aware outputs.',
      },
      {
        name: 'AI Tools',
        note: 'Experimenting with AI-powered tools for research, productivity, content development and practical problem-solving.',
      },
      {
        name: 'AI Agents',
        note: 'Exploring intelligent agents, their ability to work through multi-step tasks and the workflows that connect AI models with tools.',
        level: 'Learning',
      },
      {
        name: 'AI Research',
        note: "Following research, innovations and developments in artificial intelligence, with particular interest in India's growing AI ecosystem.",
      },
      {
        name: 'Emerging Technologies',
        note: 'Exploring new technological developments, understanding their potential applications and considering their wider impact.',
      },
    ],
  },
  {
    id: 'creative',
    label: 'Creative & Communication',
    summary: 'Combining research, creative thinking and communication to transform ideas into meaningful work.',
    skills: [
      {
        name: 'Content Creation',
        note: 'Developing informative and engaging digital content by combining research, storytelling and clear presentation.',
      },
      {
        name: 'Visual Design',
        note: 'Working with composition, typography, colour and visual hierarchy to communicate ideas through thoughtful design.',
      },
      {
        name: 'Creative Writing',
        note: 'Exploring poetry, fiction and storytelling through original ideas, narrative development and expressive writing.',
      },
      {
        name: 'Research',
        note: 'Finding credible information, evaluating sources, connecting ideas and organising findings into clear, useful insights.',
      },
      {
        name: 'Communication',
        note: 'Expressing ideas through structured writing, presentations, public speaking and audience-aware communication.',
      },
    ],
  },
];