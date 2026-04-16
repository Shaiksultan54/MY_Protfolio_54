import React from 'react';
import { cn } from '../../lib/cn';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  className?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  className,
  align = 'center',
}) => {
  const alignment = align === 'left' ? 'text-left' : 'text-center';

  return (
    <div className={cn('mb-14', alignment, className)}>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight gradient-text mb-4">
        {title}
      </h2>
      <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
};
