import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle';
  glow?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', glow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          variant === 'subtle' ? 'glass-card--subtle' : 'glass-card',
          glow && 'glass-glow',
          className
        )}
        {...props}
      />
    );
  }
);

GlassCard.displayName = 'GlassCard';
