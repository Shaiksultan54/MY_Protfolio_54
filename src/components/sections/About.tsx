import React from 'react';
import { MapPin, Calendar, Award, Target, Coffee, Code2, GraduationCap, Briefcase } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SectionHeader } from '../ui/SectionHeader';
import { CardShell } from '../ui/CardShell';
import { aboutContent, achievements, education, freelanceExperience } from '../../data/about';

const achievementIconMap = {
  Code2,
  Award,
  Coffee,
  Target,
};

export const About: React.FC = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <SectionHeader title={aboutContent.title} subtitle={aboutContent.subtitle} className="mb-0" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className={`space-y-6 transition-all duration-1000 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300">
                <MapPin className="w-5 h-5 text-cyan-600" />
                <span>{aboutContent.location}</span>
                <Calendar className="w-5 h-5 text-cyan-600 ml-6" />
                <span>{aboutContent.graduation}</span>
              </div>

              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {aboutContent.paragraphs[0]}
                </p>
                
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {aboutContent.paragraphs[1]}
                </p>
                
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {aboutContent.paragraphs[2]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">Focus Areas</h4>
                  <ul className="text-gray-600 dark:text-gray-300 space-y-1">
                    {aboutContent.focusAreas.map((area) => (
                      <li key={area}>• {area}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">Interests</h4>
                  <ul className="text-gray-600 dark:text-gray-300 space-y-1">
                    {aboutContent.interests.map((interest) => (
                      <li key={interest}>• {interest}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Side - Education & Experience Cards */}
            <div className={`space-y-6 transition-all duration-1000 delay-400 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              {/* Education Card */}
              <CardShell className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                      Education
                    </h3>
                    <p className="text-cyan-600 dark:text-cyan-400 font-medium">
                      {education.degree}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-700 dark:text-gray-300">
                    {education.institution}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {education.duration} | GPA: {education.gpa}
                  </p>
                </div>
              </CardShell>

              {/* Experience Card */}
              <CardShell className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                      Freelance Experience
                    </h3>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">
                      {freelanceExperience.company}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-700 dark:text-gray-300">
                    {freelanceExperience.summary}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {freelanceExperience.duration}
                  </p>
                </div>
              </CardShell>

              {/* Achievements Grid */}
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((item) => {
                  const Icon = achievementIconMap[item.icon];

                  return (
                  <CardShell 
                    key={item.label}
                    className="text-center p-4"
                  >
                    <Icon className="w-6 h-6 text-cyan-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                      {item.value}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {item.label}
                    </div>
                  </CardShell>
                );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
