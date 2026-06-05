import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import type { Technology } from '@shared/types/tech';
import { cn } from '@/utils/cn';

interface Props {
  tech: Technology;
}

export const TechCard = ({ tech }: Props) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <GlassCard className="p-4 flex flex-col items-center justify-center text-center gap-2 aspect-square">
        <div className="h-12 w-12 rounded-2xl glass-card--subtle flex items-center justify-center text-text-secondary overflow-hidden">
          {tech.icon_url ? (
            <img src={tech.icon_url} alt={tech.name} className="h-8 w-8 object-contain" />
          ) : (
            <span className="font-mono text-sm font-semibold">
              {tech.name.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="font-medium text-sm">{tech.name}</div>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1 w-3 rounded-full transition-colors',
                i < tech.proficiency ? 'bg-text-primary' : 'bg-text-muted/30'
              )}
            />
          ))}
        </div>
        <div className="text-[10px] uppercase tracking-wider text-text-muted">
          {tech.category}
        </div>
      </GlassCard>
    </motion.div>
  );
};
