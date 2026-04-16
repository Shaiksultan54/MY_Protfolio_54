import React, { useState } from 'react';
import {
  Code2,
  Server,
  Database,
  MonitorSmartphone,
  type LucideIcon,
} from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { skillCategories, skills } from '../../data/skills';
import { SkillCategory } from '../../types';
import { SectionHeader } from '../ui/SectionHeader';
import { CardShell } from '../ui/CardShell';

const categoryIcons: Record<string, LucideIcon> = {
  Code2,
  MonitorSmartphone,
  Server,
  Database,
};

export const Skills: React.FC = () => {
  const { ref, inView } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="max-w-6xl mx-auto">
          {/* Header */}
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <SectionHeader
              title="Skills & Expertise"
              subtitle="Full-stack developer with hands-on experience in building dynamic web and Windows applications using modern technologies and frameworks."
              className="mb-0"
            />
          </div>

          {/* Category Filter */}
          <div
            className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {skillCategories.map((category) => {
              const Icon = categoryIcons[category.icon];

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center space-x-2 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 ${
                    activeCategory === category.id
                      ? 'bg-cyan-600 text-white shadow-lg border-cyan-600'
                      : 'bg-white/80 dark:bg-gray-800/80 border-cyan-100 dark:border-cyan-900 hover:bg-cyan-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, index) => (
              <CardShell
                key={skill.name}
                className={`p-6 hover:scale-[1.02] transition-all duration-500 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  animationDelay: `${index * 100}ms`,
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-3xl">{skill.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                      {skill.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {skill.years} year{skill.years !== 1 ? 's' : ''} experience
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Proficiency
                    </span>
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: inView ? `${skill.proficiency}%` : '0%',
                        transitionDelay: `${index * 100 + 500}ms`,
                      }}
                    />
                  </div>
                </div>
              </CardShell>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
