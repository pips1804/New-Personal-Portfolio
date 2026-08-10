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
      <GlassCard className="p-3.5 sm:p-5 hairline-border flex flex-col justify-between min-h-[250px] sm:min-h-[290px] aspect-auto sm:aspect-[16/10] w-full rounded-2xl relative overflow-hidden bg-neutral-50 dark:bg-black/80 shadow-md">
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
        <div className="relative z-10 flex flex-col justify-between h-full space-y-2">
          {/* Top Tag Badges Row */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {project.is_featured && (
              <span className="badge-inverted font-mono text-[8px] sm:text-[9px] py-0.5 sm:py-1 px-2 sm:px-2.5 shadow-2xs inline-flex items-center gap-1">
                <FiStar size={10} className="fill-current" />
              </span>
            )}
            {project.tech_tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="mono-label text-[8px] sm:text-[9px] py-0.5 px-2 sm:px-2.5 rounded-full border border-neutral-400 dark:border-white/20 text-neutral-950 dark:text-white bg-neutral-200/90 dark:bg-black/50 font-bold shadow-2xs truncate max-w-[130px]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Center Info: App Icon + Title + Description */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl overflow-hidden shrink-0 border border-neutral-300 dark:border-white/20 bg-white dark:bg-black/60 flex items-center justify-center shadow-md">
                {project.cover_image ? (
                  <img
                    src={project.cover_image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
                    {project.title.charAt(0)}
                  </span>
                )}
              </div>
              <h3 className="font-display text-sm sm:text-lg font-extrabold tracking-tight text-neutral-950 dark:text-white leading-tight line-clamp-1">
                {project.title}
              </h3>
            </div>

            <p className="text-[11px] sm:text-xs text-neutral-800 dark:text-white/80 leading-relaxed font-body font-medium line-clamp-2">
              {truncate(project.description, 95)}
            </p>
          </div>

          {/* Action Buttons Row — 100% visible, no clipping on small screens */}
          <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-neutral-300 dark:border-white/15 shrink-0">
            <div className="flex items-center gap-1.5">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label border border-neutral-400 dark:border-white/25 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-black text-neutral-950 dark:text-white transition-all flex items-center gap-1 py-0.5 sm:py-1 px-2 sm:px-2.5 text-[8px] sm:text-[9px] rounded-full bg-neutral-200/90 dark:bg-black/50 font-bold shadow-2xs whitespace-nowrap"
                >
                  <FiExternalLink size={9} /> Live ↗
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label border border-neutral-400 dark:border-white/25 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-black text-neutral-950 dark:text-white transition-all flex items-center gap-1 py-0.5 sm:py-1 px-2 sm:px-2.5 text-[8px] sm:text-[9px] rounded-full bg-neutral-200/90 dark:bg-black/50 font-bold shadow-2xs whitespace-nowrap"
                >
                  <FiGithub size={9} /> Source ↗
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpen?.(project)}
              className="mono-label text-[8px] sm:text-[9px] text-neutral-950 hover:text-neutral-600 dark:text-white/80 dark:hover:text-white transition-colors inline-flex items-center gap-0.5 sm:gap-1 cursor-pointer font-bold shrink-0"
            >
              details <FiArrowRight size={9} />
            </button>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
};
