import React from 'react';
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Twitter,
} from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { CardShell } from '../ui/CardShell';
import { buttonClasses } from '../ui/buttonStyles';
import { Tag } from '../ui/Tag';
import { heroRoles, heroTechStack, profile, socialLinks } from '../../data/profile';

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
};

const roleSequence = heroRoles.flatMap((role) => [role, 1800]);

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20" aria-labelledby="hero-heading">
      {/* Animated Background */}
      <div className="absolute inset-0 particle-bg opacity-30"></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-cyan-950 dark:to-purple-950"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-cyan-500 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-20 w-16 h-16 bg-pink-500 rounded-full opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <Tag className="mb-6 text-sm font-semibold px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              Building reliable products with modern engineering practices
            </Tag>

            <h1
              id="hero-heading"
              className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
            >
              {profile.name}
            </h1>

            <div className="mt-5 text-xl md:text-2xl text-gray-700 dark:text-gray-200 min-h-[72px] flex items-center justify-center lg:justify-start">
              <TypeAnimation
                sequence={roleSequence}
                wrapper="span"
                speed={55}
                repeat={Infinity}
                className="font-semibold"
              />
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-2 mt-2 mb-6">
              <MapPin className="w-4 h-4 text-cyan-500" />
              <span className="text-gray-600 dark:text-gray-300">{profile.location}</span>
            </div>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              {profile.summary}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href={profile.resumePath}
                download
                className={buttonClasses({ variant: 'primary', size: 'lg' })}
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>

              <a
                href="#projects"
                className={buttonClasses({ variant: 'secondary', size: 'lg' })}
              >
                Explore Projects
                <ArrowDown className="w-5 h-5" />
              </a>
            </div>

            <div className="flex justify-center lg:justify-start gap-3 mb-8">
              {socialLinks.map((social) => {
                const Icon = socialIconMap[social.icon];
                const isExternal = social.href.startsWith('http');

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="glass-card p-3 hover:scale-110 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900"
                  >
                    <Icon className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {heroTechStack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-lg">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/35 via-purple-500/35 to-pink-500/35 blur-3xl" aria-hidden="true"></div>

              <div className="relative rounded-[2rem] p-1 bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500 shadow-2xl">
                <CardShell className="overflow-hidden rounded-[1.7rem] border-0 bg-white/85 dark:bg-gray-900/85">
                  <div className="relative aspect-[3/4]">
                    <img
                      src={profile.heroImage}
                      alt="Portrait of Shaik Sultan, Full Stack Developer and DevOps Engineer"
                      width={768}
                      height={1024}
                      className="h-full w-full object-cover object-top"
                      fetchPriority="high"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-gray-950/45 to-transparent" />
                  </div>
                </CardShell>
              </div>

              <CardShell className="absolute -left-3 sm:-left-6 bottom-6 px-4 py-3">
                <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Location</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{profile.location}</p>
              </CardShell>

              <CardShell className="absolute -right-3 sm:-right-6 top-6 px-4 py-3">
                <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Status</p>
                <p className="text-sm font-semibold text-green-600 dark:text-green-400">{profile.availability}</p>
              </CardShell>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};