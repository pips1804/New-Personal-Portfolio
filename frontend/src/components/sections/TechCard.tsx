import { motion } from 'framer-motion';
import type { Technology } from '@shared/types/tech';

interface Props {
  tech: Technology;
}

export const TechCard = ({ tech }: Props) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="inline-block"
    >
      <div className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-glass-border bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all font-mono text-xs sm:text-sm font-medium text-text-primary backdrop-blur-md shadow-sm">
        {tech.name}
      </div>
    </motion.div>
  );
};
