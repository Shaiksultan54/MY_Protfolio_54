import { ContactInfoItem, QuickLink, SocialLink } from '../types';

export const profile = {
  name: 'Shaik Sultan',
  headline: 'Full Stack Developer & DevOps Engineer',
  location: 'Hyderabad, Telangana',
  summary:
    'Highly adaptable and self-motivated Application Engineer with a quick-learning mindset and a passion for solving real-world problems through software.',
  availability: 'Available for new projects',
  heroImage: '/img/shaiksultan.png',
  resumePath: '/Resume/NEW_SHAIK%20SULTAN.pdf',
  email: 'shaiksultan9812@gmail.com',
  phone: '+91 9890309844',
};

export const heroRoles = [
  'Full Stack Developer',
  'DevOps Enthusiast',
  'React.js Specialist',
  'Problem Solver',
  'Tech Innovator',
];

export const heroTechStack = [
  'React.js',
  'TypeScript',
  'Node.js',
  'C# .NET',
  'MongoDB',
  'SQL Server',
];

export const quickLinks: QuickLink[] = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export const socialLinks: SocialLink[] = [
  {
    icon: 'github',
    label: 'GitHub',
    href: 'https://github.com/Shaiksultan54',
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shaik-sultan-a705b422a/',
  },
  {
    icon: 'twitter',
    label: 'Twitter / X',
    href: 'https://x.com/ShaikSulta54255',
  },
  {
    icon: 'mail',
    label: 'Email',
    href: 'mailto:shaiksultan9812@gmail.com',
  },
];

export const contactInfo: ContactInfoItem[] = [
  {
    type: 'email',
    label: 'Email',
    value: 'shaiksultan9812@gmail.com',
    href: 'mailto:shaiksultan9812@gmail.com',
  },
  {
    type: 'phone',
    label: 'Phone',
    value: '+91 9890309844',
    href: 'tel:+919890309844',
  },
  {
    type: 'location',
    label: 'Location',
    value: 'Hyderabad, Telangana',
    href: 'https://www.google.com/maps/search/?api=1&query=Hyderabad,Telangana',
  },
];
