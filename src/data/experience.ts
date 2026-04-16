import { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'MyTechIN',
    role: 'Jr. Software Engineer',
    duration: 'May 2024 - Present',
    location: 'Hyderabad, Telangana (Part-time)',
    responsibilities: [
      'Developed enterprise applications using .NET and React.js with focus on scalable architecture',
      'Built comprehensive inventory management system with real-time tracking capabilities',
      'Implemented tender management platform with automated workflow processes',
      'Collaborated with cross-functional teams in Agile development environment',
    ],
    technologies: ['React.js', 'C# .NET', 'SQL Server', 'Entity Framework', 'JWT'],
    achievements: [
      'Successfully delivered inventory management system reducing manual work by 60%',
      'Implemented JWT authentication system improving security standards',
      'Developed automated tender processing reducing approval time by 40%',
    ],
  },
  {
    id: '2',
    company: 'ISL Engineering College',
    role: 'Robotics Club Lead',
    duration: 'Sep 2022 - Present',
    location: 'Hyderabad, Telangana',
    responsibilities: [
      'Led robotics club activities and organized technical workshops',
      'Mentored junior students in robotics and IoT development',
      'Organized hackathons and technical competitions',
      'Coordinated with industry experts for guest lectures',
    ],
    technologies: ['Arduino', 'Raspberry Pi', 'IoT', 'Python', 'C++'],
    achievements: [
      'Increased club membership by 150% during leadership tenure',
      'Organized 5+ successful technical workshops and competitions',
      'Led team to hackathon finals at IIIT Hyderabad and MJ College',
    ],
  },
];
