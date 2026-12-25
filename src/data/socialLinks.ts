
/* Leave url empty until the real link is available. */
export interface SocialLink {
  label: string;
  url: string;
  icon: 'linkedin' | 'github' | 'pulse' | 'other';
}

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/arshia-teotia-3a86a8311/', icon: 'linkedin' },
  { label: 'GitHub', url: 'https://github.com/Arshia-Teotia', icon: 'github' },
  { label: 'Other profile', url: '', icon: 'other' },
];

export const pulseLinks: SocialLink[] = [
  { label: 'IndiaAI Pulse website', url: '', icon: 'pulse' },
  {
    label: 'IndiaAI Pulse on LinkedIn',
    url: 'https://www.linkedin.com/company/indiaai-pulse/posts/?viewAsMember=true',
    icon: 'linkedin',
  },
  { label: 'IndiaAI Pulse on other social media', url: '', icon: 'other' },
];
