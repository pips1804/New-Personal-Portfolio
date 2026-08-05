import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useTechStack } from '@/hooks/useTechStack';
import { TechCard } from './TechCard';
import { Spinner } from '@/components/ui/Spinner';

export const TechStackPreview = () => {
  const { data: tech, isLoading } = useTechStack();
  const items = tech.slice(0, 12);

  return (
    <section id="tech" className="relative px-4 md:px-6 py-20 border-t border-glass-border">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-2"
          >
            <div className="mono-label flex items-center gap-2">
              <span>02</span>
              <span className="text-text-muted">—</span>
              <span>tech stack</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Technologies I build with
            </h2>
          </motion.div>

          <Link
            to="/tech-stack"
            className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
          >
            view all <FiArrowRight size={12} />
          </Link>
        </div>

        {isLoading && items.length === 0 ? (
          <div className="flex justify-center py-10">
            <Spinner size="lg" />
          </div>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.04 } },
            }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
          >
            {items.map((t) => (
              <motion.div
                key={t.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <TechCard tech={t} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
