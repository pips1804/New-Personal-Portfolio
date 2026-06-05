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

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" title={project.title}>
      <div className="space-y-6">
        {project.cover_image && (
          <div className="aspect-[16/9] rounded-2xl overflow-hidden">
            <img
              src={project.cover_image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <p className="text-text-secondary leading-relaxed">
          {project.long_desc || project.description}
        </p>

        {project.images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {project.images.map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden">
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

        <div>
          <h4 className="text-xs uppercase tracking-wider text-text-muted mb-2">
            Built with
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.tech_tags.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-glass-border">
          {project.live_url && (
            <Button
              variant="solid"
              leftIcon={<FiExternalLink size={14} />}
              onClick={() => window.open(project.live_url!, '_blank')}
            >
              Live Demo
            </Button>
          )}
          {project.github_url && (
            <Button
              variant="glass"
              leftIcon={<FiGithub size={14} />}
              onClick={() => window.open(project.github_url!, '_blank')}
            >
              View Code
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
