import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Project } from '@shared/types/project';

interface Props {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailModal = ({ project, isOpen, onClose }: Props) => {
  if (!project) return null;

  const description = project.long_desc || project.description;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      align="center"
      size="md"
      title={project.title}
      className="!max-h-none overflow-visible sm:max-w-lg"
    >
      <div className="space-y-4">
        {project.cover_image && (
          <div className="w-full aspect-[16/10] max-h-48 sm:max-h-56 rounded-xl overflow-hidden border border-glass-border">
            <img
              src={project.cover_image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <p className="text-sm text-text-secondary leading-relaxed">{description}</p>

        <div>
          <h4 className="text-[10px] uppercase tracking-wider text-text-muted mb-1.5">
            Built with
          </h4>
          <div className="flex flex-wrap gap-1">
            {project.tech_tags.map((t) => (
              <Badge key={t} variant="outline" className="text-xs py-0.5">
                {t}
              </Badge>
            ))}
          </div>
        </div>

        {project.images.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {project.images.map((src, i) => (
              <div
                key={i}
                className="h-14 w-14 shrink-0 rounded-lg overflow-hidden border border-glass-border"
              >
                <img
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {(project.live_url || project.github_url) && (
          <div className="flex flex-wrap gap-2 pt-3 border-t border-glass-border">
            {project.live_url && (
              <Button
                variant="solid"
                size="sm"
                leftIcon={<FiExternalLink size={14} />}
                onClick={() => window.open(project.live_url!, '_blank')}
              >
                Live Demo
              </Button>
            )}
            {project.github_url && (
              <Button
                variant="glass"
                size="sm"
                leftIcon={<FiGithub size={14} />}
                onClick={() => window.open(project.github_url!, '_blank')}
              >
                View Code
              </Button>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
