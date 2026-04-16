import React from 'react';
import { cn } from '../../lib/cn';

interface CardShellProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
}

export const CardShell: React.FC<CardShellProps> = ({
  children,
  className,
  as = 'div',
  ...props
}) => {
  const Component = as;

  return (
    <Component
      className={cn(
        'rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-gray-800/70 shadow-lg backdrop-blur-md transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
