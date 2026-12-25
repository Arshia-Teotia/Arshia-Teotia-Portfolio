export type EntryType =
  | 'Education'
  | 'Academic milestone'
  | 'Project'
  | 'Clubs'
  | 'Certification'
  | 'Awards'
  | 'Extracurricular';

export const experience: {
  type: EntryType;
  title: string;
  detail: string;
  when: string;
}[] = [
  // Education
  {
    type: 'Education',
    title: 'B.Tech in EC (ACT)',
    detail: 'Jaypee Institute of Information Technology (JIIT), Noida.',
    when: '2026–2030',
  },
  {
    type: 'Education',
    title: 'KG–XII',
    detail: 'Gurukul The School.',
    when: '2026',
  },

  // Academic recognition
  {
    type: 'Academic milestone',
    title: 'Class X Board Examination',
    detail: 'Scored 97%.',
    when: '2024',
  },
  {
    type: 'Academic milestone',
    title: 'Class XII Board Examination',
    detail: 'Scored 94%.',
    when: '2026',
  },

  // Awards and competitions
  {
    type: 'Awards',
    title: 'Scholar Badge',
    detail: 'Recognised for consistent academic performance.',
    when: '2024–25',
  },
  {
    type: 'Awards',
    title: 'Director’s Recognition Award',
    detail: 'Recognised for outstanding performance in the Class X Board Examinations.',
    when: '2024–25',
  },
  {
    type: 'Awards',
    title: 'Best Speaker – English',
    detail: 'Awarded at Gurukul The School’s 21st Appreciation Day for the 2024–25 academic session.',
    when: '2025',
  },
  {
    type: 'Awards',
    title: 'Infinitus – 1st Place',
    detail: 'Secured first place in an inter-school webpage designing and innovation competition.',
    when: '2024–25',
  },
  {
    type: 'Awards',
    title: 'La Fête Xavierienne – Top 8',
    detail: 'Reached the Top 8 in a national-level debate competition.',
    when: '2025',
  },

  // Leadership and representation
  {
    type: 'Extracurricular',
    title: 'Vice-Captain – Technology',
    detail: 'Gurukul The School Council. Spearheaded technology initiatives and supported digital coordination for school-wide events.',
    when: '2024–25',
  },
  {
    type: 'Extracurricular',
    title: 'School Prefect',
    detail: 'Represented the student community and contributed to the organisation and discipline of school activities.',
    when: '2025–26',
  },
  {
    type: 'Extracurricular',
    title: 'Youth Advisory Group Member',
    detail: 'Generation Global. Selected to contribute perspectives on cross-cultural dialogue and student engagement.',
    when: '2025–26',
  },
  {
    type: 'Extracurricular',
    title: 'National Executive Member',
    detail: 'The Indian Vidhyarthi. Contributed to youth representation and student-focused initiatives.',
    when: '2024–25',
  },
  {
    type: 'Extracurricular',
    title: 'IVECA Global Youth Leadership Forum',
    detail: 'Participated in an international youth leadership programme focused on global citizenship and intercultural competence.',
    when: '2026',
  },
  {
    type: 'Extracurricular',
    title: 'IVECA Global Classroom Program',
    detail: 'Participated in international virtual classroom exchanges, engaging with students across cultures.',
    when: '2024',
  },

  // College clubs
  {
    type: 'Clubs',
    title: 'AI TRONICS',
    detail: 'Student member at JIIT.',
    when: '2026–Present',
  },
  {
    type: 'Clubs',
    title: 'AI/ML Club',
    detail: 'Student member at JIIT.',
    when: '2026–Present',
  },
  {
    type: 'Clubs',
    title: 'JYC Youth Club',
    detail: 'Student member at JIIT.',
    when: '2026–Present',
  },

  // Projects and initiatives
  {
    type: 'Project',
    title: 'IndiaAI Pulse',
    detail: 'Founded an independent initiative exploring and communicating developments in artificial intelligence across India.',
    when: '2025–Present',
  },
  {
    type: 'Project',
    title: 'Student Performance Analyzer',
    detail: 'Developed a student records management project involving Python, SQL, and C.',
    when: '2026',
  },
  {
    type: 'Project',
    title: 'RFID Smart Attendance System',
    detail: 'An Arduino-based attendance system using an RC522 RFID reader and LCD display.',
    when: '2026',
  },

  // Certifications
  {
    type: 'Certification',
    title: 'iSTEP Masterclass',
    detail: 'Completed a masterclass covering Data Science, Artificial Intelligence, and Cybersecurity & Privacy.',
    when: '2026',
  },
  {
    type: 'Certification',
    title: 'Business Analysis & Process Management',
    detail: 'Coursera project certificate.',
    when: '2025',
  },
];