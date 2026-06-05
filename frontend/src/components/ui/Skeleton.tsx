import { cn } from '@/utils/cn';

interface Props {
  className?: string;
}

export const Skeleton = ({ className }: Props) => (
  <div
    aria-hidden
    className={cn(
      'rounded-2xl bg-white/[0.05] dark:bg-white/[0.04] animate-pulse',
      className
    )}
  />
);
