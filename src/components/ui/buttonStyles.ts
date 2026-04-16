import { cn } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'success' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export const buttonClasses = ({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 disabled:cursor-not-allowed disabled:opacity-60';

  const variants: Record<ButtonVariant, string> = {
    primary:
      'text-white bg-gradient-to-r from-cyan-600 to-purple-600 shadow-lg hover:from-cyan-700 hover:to-purple-700 hover:shadow-xl hover:-translate-y-0.5',
    secondary:
      'border border-gray-300 dark:border-gray-600 bg-white/70 dark:bg-gray-800/70 text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-gray-800',
    ghost:
      'text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/30',
    success:
      'text-white bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl',
    danger: 'text-white bg-red-600 hover:bg-red-700 shadow-lg hover:shadow-xl',
  };

  const sizes: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return cn(base, variants[variant], sizes[size], className);
};
