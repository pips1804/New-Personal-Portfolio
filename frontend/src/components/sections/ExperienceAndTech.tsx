import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiExternalLink, FiArrowRight } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { formatDateRange } from '@/utils/formatDate';
import { useExperiences } from '@/hooks/useExperiences';
import { useTechStack } from '@/hooks/useTechStack';
import { TechCard } from './TechCard';
import { Spinner } from '@/components/ui/Spinner';

export const ExperienceAndTech = () => {
  const { data: experiences } = useExperiences();
  const { data: tech, isLoading: techLoading } = useTechStack();
  const safeExperiences = Array.isArray(experiences) ? experiences : [];
  const safeTech = Array.isArray(tech) ? tech : [];
  // Strictly display ONLY featured (starred) technologies on client side
  const featuredTech = safeTech.filter((t) => Boolean(t.is_featured));

  return (
    <section id="experience" className="relative px-4 md:px-6 py-20 border-t border-glass-border">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Section Header Marker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-2"
        >
          <div className="mono-label flex items-center gap-2">
            <span>02</span>
            <span className="text-text-muted">—</span>
            <span>experience & tech stack</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            Career Journey & Technologies
          </h2>
        </motion.div>

        {/* 2-Column Unified Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Experience Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="mono-label text-text-muted text-[10px] uppercase">
              WORK HISTORY
            </div>

            <div className="relative pl-4 border-l border-glass-border space-y-6">
              {safeExperiences.map((exp) => {
                const period = formatDateRange(exp.start_date, exp.end_date, exp.is_current);
                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="relative"
                  >
                    <span
                      aria-hidden
                      className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-text-primary ring-4 ring-bg-primary"
                    />

                    <GlassCard className="p-3.5 sm:p-5 hairline-border space-y-2 sm:space-y-3 overflow-hidden">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading font-semibold text-sm sm:text-lg text-text-primary leading-tight">
                          {exp.role}
                        </h3>
                        {exp.is_current && <Badge variant="solid" className="shrink-0 text-[9px] sm:text-xs">Current</Badge>}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 text-xs sm:text-sm text-text-secondary">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-medium text-text-primary break-words">{exp.company}</span>
                          {exp.company_url && (
                            <a
                              href={exp.company_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${exp.company} website`}
                              className="text-text-muted hover:text-text-primary transition-colors shrink-0"
                            >
                              <FiExternalLink size={12} />
                            </a>
                          )}
                        </div>
                        {period && (
                          <span className="mono-label text-[9px] sm:text-[10px] text-text-muted shrink-0">
                            <span className="hidden sm:inline">· </span>{period}
                          </span>
                        )}
                      </div>

                      {exp.description && (
                        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-body">
                          {exp.description}
                        </p>
                      )}

                      <ul className="space-y-1">
                        {exp.achievements.map((a) => (
                          <li
                            key={a}
                            className="text-xs sm:text-sm text-text-secondary flex gap-2 leading-relaxed"
                          >
                            <span className="text-text-muted shrink-0">—</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.tech_used.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {exp.tech_used.map((t) => (
                            <Badge key={t} variant="outline">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Tech Stack Grid */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <div className="mono-label text-text-muted text-[10px] uppercase">
                KEY SKILLS & TOOLS
              </div>
              <Link
                to="/tech-stack"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
              >
                view all <FiArrowRight size={11} />
              </Link>
            </div>

            {techLoading && featuredTech.length === 0 ? (
              <div className="flex justify-center py-8">
                <Spinner size="lg" />
              </div>
            ) : (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.04 } },
                }}
                className="flex flex-wrap gap-2 sm:gap-2.5"
              >
                {featuredTech.map((t) => (
                  <motion.div
                    key={t.id}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                    }}
                  >
                    <TechCard tech={t} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
