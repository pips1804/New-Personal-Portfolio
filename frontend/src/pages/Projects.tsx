import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Seo } from '@/components/layout/Seo';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { ProjectDetailModal } from '@/components/sections/ProjectDetailModal';
import { Badge } from '@/components/ui/Badge';
import { useProjects } from '@/hooks/useProjects';
import { cn } from '@/utils/cn';
import type { Project } from '@shared/types/project';

const Projects = () => {
  const { data: projects } = useProjects();
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const tags = useMemo(() => {
    const all = new Set<string>();
    projects.forEach((p) => p.tech_tags.forEach((t) => all.add(t)));
    return ['All', ...Array.from(all).sort()];
  }, [projects]);

  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.tech_tags.includes(filter));
  }, [filter, projects]);

  return (
    <PageWrapper>
      <Seo
        title="Projects"
        description="A collection of projects I've shipped or am building."
      />

      <header className="mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-5xl md:text-6xl tracking-tight"
        >
          Projects
        </motion.h1>
        <p className="mt-4 text-text-secondary max-w-2xl">
          Selected work — from production apps to weekend experiments.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-10">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setFilter(tag)}
            className={cn(
              'transition-all',
              tag === filter ? 'opacity-100' : 'opacity-60 hover:opacity-100'
            )}
          >
            <Badge variant={tag === filter ? 'solid' : 'outline'}>{tag}</Badge>
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filtered.map((p) => (
          <motion.div
            key={p.id}
            layout
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ProjectCard project={p} onOpen={setSelected} />
          </motion.div>
        ))}
      </motion.div>

      <ProjectDetailModal
        project={selected}
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
      />
    </PageWrapper>
  );
};

export default Projects;
