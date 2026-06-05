import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'solid';
}

export const Badge = ({ className, variant = 'default', ...props }: BadgeProps) => {
  const variants = {
    default:
      'glass-card--subtle text-text-secondary px-3 py-1 text-xs font-medium',
    outline:
      'border border-glass-border text-text-secondary px-3 py-1 text-xs font-medium rounded-full',
    solid: 'bg-text-primary text-bg-primary px-3 py-1 text-xs font-semibold rounded-full',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full whitespace-nowrap',
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
