import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'solid';
}

export const Badge = ({ className, variant = 'default', ...props }: BadgeProps) => {
  const variants = {
    default:
      'border border-glass-border text-text-secondary bg-white/[0.03]',
    outline:
      'border border-glass-border text-text-muted',
    solid:
      'badge-inverted',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-mono text-[10px] uppercase tracking-wider font-medium px-2.5 py-0.5 whitespace-nowrap',
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
