import React from 'react';
import { cn } from '../../lib/cn';

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export const Tag: React.FC<TagProps> = ({ children, className }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-cyan-200/80 dark:border-cyan-800/60 bg-cyan-50/80 dark:bg-cyan-900/30 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300',
        className
      )}
    >
      {children}
    </span>
  );
};
