import { Achievement } from '../types';

export const aboutContent = {
  title: 'About Me',
  subtitle:
    'Full Stack Developer passionate about building impactful digital solutions',
  location: 'Hyderabad, Telangana',
  graduation: 'Graduated - 2025 (CSE)',
  paragraphs: [
    'I’m a passionate Full Stack Developer and DevOps Enthusiast with a strong foundation in modern web technologies and backend systems. I completed my Bachelor of Engineering in Computer Science from ISL Engineering College, Osmania University.',
    'I’ve gained practical experience working as a Freelance Developer with MYTECHIN, where I collaborated on real-world projects on a project-based model. My work involves developing scalable web applications, optimizing performance, and ensuring seamless user experiences.',
    'During my college journey, I actively participated in multiple hackathons, technical events, and led the Robotics Club, which strengthened my teamwork and leadership skills. I enjoy tackling complex challenges and transforming ideas into well-engineered digital solutions.',
  ],
  focusAreas: [
    'Full Stack Development',
    'Cloud & DevOps',
    'API Integration',
    'UI/UX Design',
  ],
  interests: [
    'Robotics & IoT',
    'AI/ML Applications',
    'Open Source',
    'Hackathons',
  ],
};

export const achievements: Achievement[] = [
  { icon: 'Code2', label: 'Projects Completed', value: '20+' },
  { icon: 'Award', label: 'Hackathons Participated', value: '5+' },
  { icon: 'Coffee', label: 'Cups of Coffee', value: '500+' },
  { icon: 'Target', label: 'Client Satisfaction', value: '98%' },
];

export const education = {
  degree: 'B.E. - Computer Science Engineering',
  institution: 'ISL Engineering College, Osmania University',
  duration: '2021 - 2025',
  gpa: '7.77/10',
};

export const freelanceExperience = {
  company: 'MYTECHIN (Project-based)',
  summary:
    'Worked on multiple freelance web development projects focusing on ASP.NET Core, React, and database integration.',
  duration: 'May 2024 - Present',
};
