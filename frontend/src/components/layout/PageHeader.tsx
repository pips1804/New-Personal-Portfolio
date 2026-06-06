import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import { cn } from '@/utils/cn';

interface PageHeaderProps {
  title: string;
  description?: string;
  className?: string;
}

export const PageHeader = ({ title, description, className }: PageHeaderProps) => (
  <header className={cn('mb-16', className)}>
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-6 group"
    >
      <FiArrowLeft
        size={14}
        aria-hidden
        className="transition-transform group-hover:-translate-x-0.5"
      />
      Back to home
    </Link>
    <motion.h1
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="font-display text-5xl md:text-6xl tracking-tight"
    >
      {title}
    </motion.h1>
    {description && (
      <p className="mt-4 text-text-secondary max-w-2xl">{description}</p>
    )}
  </header>
);
