import React, { useState, useEffect } from 'react';
import { Menu, X, User, Code, Briefcase, Mail, Wrench, type LucideIcon } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { quickLinks, profile } from '../../data/profile';

const navIcons: Record<string, LucideIcon> = {
  About: User,
  Skills: Code,
  Projects: Briefcase,
  Experience: Briefcase,
  Services: Wrench,
  Contact: Mail,
};

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-card backdrop-blur-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="font-orbitron w-8 h-8 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  SK
                </div>
                <span className="font-orbitron text-xl font-bold gradient-text">{profile.name}</span>
              </div>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {quickLinks.map((item) => {
                const Icon = navIcons[item.name] ?? Code;

                return (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 flex items-center space-x-1"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </a>
                );
              })}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="glass-card p-2 hover:scale-110 transition-all duration-300"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden" id="mobile-navigation">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-card backdrop-blur-lg">
            {quickLinks.map((item) => {
              const Icon = navIcons[item.name] ?? Code;

              return (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 flex items-center space-x-2"
                onClick={() => setIsOpen(false)}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};