import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import type { Technology } from '@shared/types/tech';

interface Props {
  tech: Technology;
}

export const TechCard = ({ tech }: Props) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <GlassCard className="px-3.5 py-3 flex flex-col justify-center gap-1 hairline-border rounded-xl">
        <div className="font-body font-semibold text-xs sm:text-sm text-text-primary">
          {tech.name}
        </div>
        <div className="mono-label text-[9px] text-text-muted">
          {tech.category}
        </div>
      </GlassCard>
    </motion.div>
  );
};
