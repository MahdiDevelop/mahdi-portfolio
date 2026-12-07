export interface SocialLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface TimelineItem {
  type: "work" | "education";
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  features?: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  photo: string;
  summary: string;
  heroHeadline: [string, string];
  heroSubtitle: string;
  highlights: string[];
  languages: string[];
  socials: SocialLink[];
}
