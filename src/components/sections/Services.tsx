import React from 'react';
import { Brain, Code, Monitor, Smartphone, type LucideIcon } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { services } from '../../data/services';
import { CardShell } from '../ui/CardShell';
import { SectionHeader } from '../ui/SectionHeader';
import { Tag } from '../ui/Tag';

const serviceIcons: Record<string, LucideIcon> = {
  Code,
  Monitor,
  Smartphone,
  Brain,
};

export const Services: React.FC = () => {
  const { ref, inView } = useScrollAnimation();

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700',
      purple:
        'from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700',
      green:
        'from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700',
      orange: 'from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getBgColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 dark:bg-blue-900/20',
      purple: 'bg-purple-50 dark:bg-purple-900/20',
      green: 'bg-green-50 dark:bg-green-900/20',
      orange: 'bg-orange-50 dark:bg-orange-900/20',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 transition-colors duration-300"
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="max-w-7xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <SectionHeader
              title="My Expertise"
              subtitle="Comprehensive development solutions across multiple platforms and technologies"
              className="mb-0"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon];

              return (
                <CardShell
                  key={service.id}
                  className={`p-8 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 group border border-gray-200 dark:border-gray-700 ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className={`p-4 rounded-xl bg-gradient-to-r ${getColorClasses(service.color)} text-white transition-all duration-300 group-hover:scale-110 shadow-lg`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-sm">
                        {service.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2 text-sm flex items-center">
                          <span className="mr-2">🚀</span>
                          Projects Built:
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {service.projects.map((project) => (
                            <Tag
                              key={project}
                              className={`${getBgColorClasses(service.color)} text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600`}
                            >
                              {project}
                            </Tag>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2 text-sm flex items-center">
                          <span className="mr-2">⚡</span>
                          Key Technologies:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <Tag
                              key={tech}
                              className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600"
                            >
                              {tech}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardShell>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
