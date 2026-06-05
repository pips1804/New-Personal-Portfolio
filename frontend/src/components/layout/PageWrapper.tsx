import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  noPadding?: boolean;
}

export const PageWrapper = ({
  children,
  className,
  containerClassName,
  noPadding,
}: PageWrapperProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn('min-h-screen w-full', className)}
    >
      <div
        className={cn(
          'mx-auto w-full max-w-7xl',
          !noPadding && 'px-4 md:px-6 lg:px-10 pt-32 md:pt-36 pb-24',
          containerClassName
        )}
      >
        {children}
      </div>
    </motion.div>
  );
};
