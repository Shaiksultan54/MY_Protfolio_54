import { Skill, SkillCategoryFilter } from '../types';

export const skillCategories: SkillCategoryFilter[] = [
  { id: 'all', label: 'All Skills', icon: 'Code2' },
  { id: 'frontend', label: 'Frontend', icon: 'MonitorSmartphone' },
  { id: 'backend', label: 'Backend', icon: 'Server' },
  { id: 'database', label: 'Database', icon: 'Database' },
];

export const skills: Skill[] = [
  { name: 'React.js', category: 'frontend', proficiency: 85, years: 1, icon: '⚛️' },
  { name: 'WinForms', category: 'frontend', proficiency: 90, years: 1, icon: '🪟' },
  { name: 'HTML5 / CSS3', category: 'frontend', proficiency: 92, years: 2, icon: '🌐' },
  { name: 'JavaScript', category: 'frontend', proficiency: 88, years: 2, icon: '🟨' },
  { name: 'ASP.NET Core', category: 'backend', proficiency: 90, years: 2, icon: '🔷' },
  { name: 'C#', category: 'backend', proficiency: 92, years: 2, icon: '💠' },
  {
    name: '.NET (Windows & Web Apps)',
    category: 'backend',
    proficiency: 88,
    years: 2,
    icon: '🧩',
  },
  { name: 'Node.js', category: 'backend', proficiency: 80, years: 1, icon: '🟢' },
  { name: 'Python', category: 'backend', proficiency: 60, years: 0.5, icon: '🐍' },
  { name: 'SQL Server', category: 'database', proficiency: 90, years: 2, icon: '🗄️' },
  { name: 'MongoDB', category: 'database', proficiency: 80, years: 1, icon: '🍃' },
];
