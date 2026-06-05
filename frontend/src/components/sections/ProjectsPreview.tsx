import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useFeaturedProjects } from '@/hooks/useProjects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';
import type { Project } from '@shared/types/project';

export const ProjectsPreview = () => {
  const { data: projects } = useFeaturedProjects();
  const featured = projects.slice(0, 6);
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative px-4 md:px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-5xl tracking-tight"
          >
            Recent projects
          </motion.h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            View all projects <FiArrowRight size={14} />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featured.map((p) => (
            <motion.div
              key={p.id}
              className="h-full"
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
            >
              <ProjectCard project={p} onOpen={setSelected} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selected}
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
      />
    </section>
  );
};
