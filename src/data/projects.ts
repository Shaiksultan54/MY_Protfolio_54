import { Project, ProjectCategoryFilter } from '../types';

export const projectCategories: ProjectCategoryFilter[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Apps' },
  { id: 'desktop', label: 'Desktop Apps' },
  { id: 'mobile', label: 'IoT/Embedded' },
  { id: 'ai', label: 'AI/ML' },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'ResQ_Bubble',
    emoji: '🚨',
    description:
      'Real-time disaster relief platform with IoT integration and AI-powered resource allocation for emergency response. Finalist at HackForge hosted by ISL Engineering College.',
    techStack: ['React.js', 'Node.js', 'MongoDB', 'Socket.IO', 'IoT', 'AI/ML'],
    category: 'web',
    status: 'complete',
    githubUrl: 'https://github.com/Shaiksultan54/ResQ_Bubble',
    liveUrl: null,
    imageUrl: '/img/Screenshot%20(149).png',
  },
  {
    id: '2',
    title: 'Trait-Tracer',
    emoji: '🎯',
    description:
      'AI-powered personality-based recruitment platform with advanced candidate matching algorithms and automated screening using machine learning.',
    techStack: ['React.js', 'Python', 'TensorFlow', 'PostgreSQL', 'AI/ML'],
    category: 'ai',
    status: 'progress',
    githubUrl: 'https://github.com/Shaiksultan54',
    liveUrl: null,
    imageUrl:
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: '3',
    title: 'C4GT - SEETA Project',
    emoji: '💼',
    description:
      'Open-source contribution to SEETA during C4GT program with NSUT. Contributed to government tech initiatives and invoice management systems.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Open Source'],
    category: 'web',
    status: 'complete',
    githubUrl: 'https://github.com/Shaiksultan54',
    liveUrl: null,
    imageUrl:
      'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: '4',
    title: 'Farmer Management System',
    emoji: '🌾',
    description:
      'Comprehensive farmer management system with predictive analytics for crop yield optimization and agricultural data management.',
    techStack: ['ASP.NET Core', 'Entity Framework', 'SQL Server', 'C#'],
    category: 'web',
    status: 'complete',
    githubUrl: 'https://github.com/Shaiksultan54',
    liveUrl: null,
    imageUrl:
      'https://images.pexels.com/photos/2132171/pexels-photo-2132171.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: '5',
    title: 'Inventory Management System',
    emoji: '📦',
    description:
      'Enterprise-grade inventory management platform with real-time tracking, automated reordering, and comprehensive reporting.',
    techStack: ['C# .NET', 'WPF', 'SQL Server', 'Entity Framework'],
    category: 'desktop',
    status: 'complete',
    githubUrl: 'https://github.com/Shaiksultan54',
    liveUrl: null,
    imageUrl:
      'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: '6',
    title: 'Tender Management Platform',
    emoji: '📋',
    description:
      'Complete tender management solution with document handling, automated workflow processes, and bid tracking system.',
    techStack: ['React.js', 'Node.js', 'PostgreSQL', 'JWT', 'REST API'],
    category: 'web',
    status: 'progress',
    githubUrl: 'https://github.com/Shaiksultan54',
    liveUrl: null,
    imageUrl:
      'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: '7',
    title: 'IoT Robotics Projects',
    emoji: '🤖',
    description:
      'Collection of IoT and robotics projects developed using Tinkercad. Includes circuit designs and embedded systems programming.',
    techStack: ['Arduino', 'IoT', 'C++', 'Tinkercad', 'Embedded Systems'],
    category: 'mobile',
    status: 'complete',
    githubUrl: 'https://github.com/Shaiksultan54',
    liveUrl: null,
    imageUrl:
      'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];
