import { motion } from 'framer-motion';
import { Seo } from '@/components/layout/Seo';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { TechCard } from '@/components/sections/TechCard';
import { useTechStack } from '@/hooks/useTechStack';
import type { TechCategory } from '@shared/types/tech';

const CATEGORIES: { key: TechCategory; label: string }[] = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'devops', label: 'DevOps' },
  { key: 'tools', label: 'Tools' },
];

const TechStack = () => {
  const { data: tech } = useTechStack();
  return (
    <PageWrapper>
      <Seo
        title="Tech Stack"
        description="Technologies I use to ship production software."
      />

      <header className="mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-5xl md:text-6xl tracking-tight"
        >
          Tech Stack
        </motion.h1>
        <p className="mt-4 text-text-secondary max-w-2xl">
          A curated set of tools I reach for, organized by where they live in the stack.
        </p>
      </header>

      {CATEGORIES.map((cat, idx) => {
        const items = tech.filter((t) => t.category === cat.key);
        if (items.length === 0) return null;
        return (
          <section key={cat.key} className="mb-16">
            <motion.h2
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="font-heading text-xs uppercase tracking-[0.2em] text-text-muted mb-6"
            >
              {cat.label}
            </motion.h2>
            <motion.div
              initial="show"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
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
          </section>
        );
      })}
    </PageWrapper>
  );
};

export default TechStack;
