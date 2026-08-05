import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiLayers, FiGrid } from 'react-icons/fi';
import { useFeaturedProjects } from '@/hooks/useProjects';
import { ProjectCard } from './ProjectCard';
import { ProjectStackedCarousel } from './ProjectStackedCarousel';
import { ProjectDetailModal } from './ProjectDetailModal';
import type { Project } from '@shared/types/project';
import { cn } from '@/utils/cn';

export const ProjectsPreview = () => {
  const { data: projects } = useFeaturedProjects();
  const featured = Array.isArray(projects) ? projects : [];
  const [selected, setSelected] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('stack');

  return (
    <section id="projects" className="relative px-4 md:px-6 py-20 border-t border-glass-border">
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
              <span>03</span>
              <span className="text-text-muted">—</span>
              <span>featured projects</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Recent Work & Applications
            </h2>
          </motion.div>

          <div className="flex items-center gap-4">
            {/* View Mode Switcher */}
            <div className="inline-flex items-center p-1 rounded-lg glass-card border border-glass-border gap-1">
              <button
                type="button"
                onClick={() => setViewMode('stack')}
                className={cn(
                  'flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono uppercase tracking-wider transition-all cursor-pointer',
                  viewMode === 'stack'
                    ? 'bg-text-primary text-bg-primary font-bold'
                    : 'text-text-muted hover:text-text-primary'
                )}
              >
                <FiLayers size={12} />
                <span>Stack</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={cn(
                  'flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono uppercase tracking-wider transition-all cursor-pointer',
                  viewMode === 'grid'
                    ? 'bg-text-primary text-bg-primary font-bold'
                    : 'text-text-muted hover:text-text-primary'
                )}
              >
                <FiGrid size={12} />
                <span>Grid</span>
              </button>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
            >
              all projects <FiArrowRight size={12} />
            </Link>
          </div>
        </div>

        {/* Dynamic View Mode */}
        {viewMode === 'stack' ? (
          <ProjectStackedCarousel projects={featured} onOpenModal={setSelected} />
        ) : (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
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
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
              >
                <ProjectCard project={p} onOpen={setSelected} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <ProjectDetailModal
        project={selected}
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
      />
    </section>
  );
};
