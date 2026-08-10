import { motion } from 'framer-motion';
import { Seo } from '@/components/layout/Seo';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { PageHeader } from '@/components/layout/PageHeader';
import { TechCard } from '@/components/sections/TechCard';
import { useTechStack } from '@/hooks/useTechStack';
import { useContentStore } from '@/store/contentStore';

const TechStack = () => {
  const { data: tech } = useTechStack();
  const categories = useContentStore((s) => s.techCategories);

  return (
    <PageWrapper>
      <Seo
        title="Tech Stack"
        description="Technologies I use to ship production software."
      />

      <PageHeader
        title="Tech Stack"
        description="A curated set of tools I reach for, organized by where they live in the stack."
      />

      {categories.map((cat, idx) => {
        const items = tech
          .filter((t) => t.category.toLowerCase() === cat.toLowerCase())
          .sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));

        if (items.length === 0) return null;
        return (
          <section key={cat} className="mb-16">
            <motion.h2
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="font-heading text-xs uppercase tracking-[0.2em] text-text-muted mb-6 capitalize"
            >
              {cat}
            </motion.h2>
            <motion.div
              initial="show"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
              className="flex flex-wrap gap-2 sm:gap-3"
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
