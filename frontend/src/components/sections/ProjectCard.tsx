import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { truncate } from '@/utils/truncate';
import type { Project } from '@shared/types/project';

interface Props {
  project: Project;
  onOpen?: (project: Project) => void;
}

export const ProjectCard = ({ project, onOpen }: Props) => {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group h-full"
    >
      <GlassCard className="overflow-hidden h-full flex flex-col">
        <button
          type="button"
          onClick={() => onOpen?.(project)}
          className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden text-left"
          aria-label={`Open ${project.title}`}
        >
          {project.cover_image ? (
            <img
              src={project.cover_image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center">
              <span className="font-display text-4xl text-text-muted">
                {project.title.charAt(0)}
              </span>
            </div>
          )}
          {project.is_featured && (
            <Badge variant="solid" className="absolute top-3 left-3">
              Featured
            </Badge>
          )}
        </button>

        <div className="p-4 flex flex-col flex-1 min-h-0 gap-3">
          <h3 className="font-heading font-semibold text-lg leading-tight">
            {project.title}
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed flex-1 min-h-[3.75rem]">
            {truncate(project.description, 130)}
          </p>
          <div className="mt-auto flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5 min-h-[1.75rem] content-start">
              {project.tech_tags.slice(0, 4).map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-glass-border min-h-[2.25rem]">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors"
                >
                  <FiExternalLink size={12} /> Live
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors"
                >
                  <FiGithub size={12} /> Code
                </a>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
};
