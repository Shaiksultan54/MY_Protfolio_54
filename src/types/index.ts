export type ProjectCategory = 'web' | 'desktop' | 'mobile' | 'ai';
export type ProjectStatus = 'complete' | 'progress';

export interface Project {
  id: string;
  title: string;
  emoji: string;
  description: string;
  techStack: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string | null;
  imageUrl: string;
}

export interface ProjectCategoryFilter {
  id: 'all' | ProjectCategory;
  label: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export type SkillCategory = 'all' | 'frontend' | 'backend' | 'database';

export interface Skill {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  proficiency: number;
  years: number;
  icon: string;
}

export interface SkillCategoryFilter {
  id: SkillCategory;
  label: string;
  icon: 'Code2' | 'MonitorSmartphone' | 'Server' | 'Database';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  icon: 'Code' | 'Monitor' | 'Smartphone' | 'Brain';
  color: 'blue' | 'purple' | 'green' | 'orange';
  projects: string[];
}

export interface Achievement {
  icon: 'Code2' | 'Award' | 'Coffee' | 'Target';
  label: string;
  value: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'twitter' | 'mail';
}

export interface QuickLink {
  name: string;
  href: string;
}

export interface ContactInfoItem {
  type: 'email' | 'phone' | 'location';
  label: string;
  value: string;
  href: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  preview: string;
  readTime: number;
  imageUrl: string;
  engagementMetrics: {
    likes: number;
    views: number;
    comments: number;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  testimonial: string;
  rating: number;
  photoUrl: string;
}