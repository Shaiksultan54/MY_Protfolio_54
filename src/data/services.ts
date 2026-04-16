import { Service } from '../types';

export const services: Service[] = [
  {
    id: '1',
    title: 'Web Applications',
    description:
      'Full-stack web applications using modern frameworks and best practices. Building responsive, scalable solutions from frontend to backend with real-time capabilities.',
    technologies: [
      'React.js',
      'Node.js',
      'MongoDB',
      'PostgreSQL',
      'Socket.IO',
      'REST APIs',
    ],
    icon: 'Code',
    color: 'blue',
    projects: ['ResQ_Bubble', 'Tender Management', 'C4GT/SEETA'],
  },
  {
    id: '2',
    title: 'Desktop Applications',
    description:
      'Enterprise-grade desktop applications with robust data management. Building Windows applications with WPF and .NET technologies for business solutions.',
    technologies: ['C# .NET', 'WPF', 'SQL Server', 'Entity Framework', 'ASP.NET Core'],
    icon: 'Monitor',
    color: 'purple',
    projects: ['Inventory Management', 'Farmer Management System'],
  },
  {
    id: '3',
    title: 'Mobile & IoT',
    description:
      'IoT solutions and embedded systems development. Building smart devices, robotics projects, and mobile integrations with real-time data processing.',
    technologies: ['Arduino', 'IoT', 'Embedded C++', 'Tinkercad', 'React Native'],
    icon: 'Smartphone',
    color: 'green',
    projects: ['ResQ_Bubble IoT', 'Robotics Projects'],
  },
  {
    id: '4',
    title: 'AI/ML Solutions',
    description:
      'AI-powered applications with machine learning algorithms. Implementing intelligent systems for predictive analytics, personality assessment, and automated decision-making.',
    technologies: ['Python', 'TensorFlow', 'AI/ML', 'Predictive Analytics', 'NLP'],
    icon: 'Brain',
    color: 'orange',
    projects: ['Trait-Tracer', 'ResQ_Bubble AI', 'Crop Yield Prediction'],
  },
];
