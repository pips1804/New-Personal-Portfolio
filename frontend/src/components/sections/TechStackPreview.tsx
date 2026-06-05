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
    <section id="tech" className="relative px-4 md:px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-5xl tracking-tight"
          >
            Tech I work with
          </motion.h2>
          <Link
            to="/tech-stack"
            className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            View all <FiArrowRight size={14} />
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
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {items.map((t) => (
            <motion.div
              key={t.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
