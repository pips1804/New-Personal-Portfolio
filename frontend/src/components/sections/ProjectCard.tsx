import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiArrowRight, FiStar } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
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
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group h-full w-full"
    >
      <GlassCard className="p-3 sm:p-4 hairline-border flex flex-col justify-between min-h-[215px] sm:min-h-[245px] aspect-auto sm:aspect-[16/9.5] w-full rounded-xl sm:rounded-2xl relative overflow-hidden bg-neutral-50 dark:bg-black/80 shadow-md">
        {/* Faded Cover Image Background */}
        {project.cover_image ? (
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={project.cover_image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-15 dark:opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-50/98 via-neutral-50/85 to-neutral-50/45 dark:from-black/95 dark:via-black/80 dark:to-black/50" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 halftone-bg opacity-30" />
        )}

        {/* Foreground Content */}
        <div className="relative z-10 flex flex-col justify-between h-full space-y-1.5">
          {/* Top Tag Badges Row */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {project.is_featured && (
              <span className="badge-inverted font-mono text-[8px] sm:text-[9px] py-0.5 px-2 shadow-2xs inline-flex items-center gap-1">
                <FiStar size={9} className="fill-current" />
              </span>
            )}
            {project.tech_tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="mono-label text-[8px] sm:text-[9px] py-0.5 px-2 rounded-full border border-neutral-400 dark:border-white/20 text-neutral-950 dark:text-white bg-neutral-200/90 dark:bg-black/50 font-bold shadow-2xs truncate max-w-[120px]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Center Info: App Icon + Title + Shorter Description */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg overflow-hidden shrink-0 border border-neutral-300 dark:border-white/20 bg-white dark:bg-black/60 flex items-center justify-center shadow-sm">
                {project.cover_image ? (
                  <img
                    src={project.cover_image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-sm sm:text-base font-bold text-neutral-950 dark:text-white">
                    {project.title.charAt(0)}
                  </span>
                )}
              </div>
              <h3 className="font-display text-xs sm:text-base font-extrabold tracking-tight text-neutral-950 dark:text-white leading-tight line-clamp-1">
                {project.title}
              </h3>
            </div>

            <p className="text-[10px] sm:text-xs text-neutral-800 dark:text-white/80 leading-snug font-body font-medium line-clamp-2">
              {truncate(project.description, 65)}
            </p>
          </div>

          {/* Compact Action Buttons Row */}
          <div className="flex items-center justify-between gap-1.5 pt-1.5 border-t border-neutral-300 dark:border-white/15 shrink-0">
            <div className="flex items-center gap-1.5">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label border border-neutral-400 dark:border-white/25 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-black text-neutral-950 dark:text-white transition-all flex items-center gap-1 py-0.5 px-2 text-[8px] sm:text-[9px] rounded-full bg-neutral-200/90 dark:bg-black/50 font-bold shadow-2xs whitespace-nowrap"
                >
                  <FiExternalLink size={8} /> Live ↗
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label border border-neutral-400 dark:border-white/25 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-black text-neutral-950 dark:text-white transition-all flex items-center gap-1 py-0.5 px-2 text-[8px] sm:text-[9px] rounded-full bg-neutral-200/90 dark:bg-black/50 font-bold shadow-2xs whitespace-nowrap"
                >
                  <FiGithub size={8} /> Source ↗
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpen?.(project)}
              className="mono-label text-[8px] sm:text-[9px] text-neutral-950 hover:text-neutral-600 dark:text-white/80 dark:hover:text-white transition-colors inline-flex items-center gap-0.5 cursor-pointer font-bold shrink-0"
            >
              details <FiArrowRight size={8} />
            </button>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
};
