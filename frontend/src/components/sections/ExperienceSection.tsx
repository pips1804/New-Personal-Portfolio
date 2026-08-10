import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { formatDateRange } from '@/utils/formatDate';
import { useExperiences } from '@/hooks/useExperiences';
import { cn } from '@/utils/cn';

export const ExperienceSection = () => {
  const { data: experiences } = useExperiences();
  return (
    <section id="experience" className="relative px-4 md:px-6 py-20 border-t border-glass-border">
      <div className="mx-auto max-w-5xl space-y-8">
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
            <span>experience</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            Career & Work Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical 1px Hairline Timeline Rail */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-4 md:left-1/2 w-px bg-glass-border md:-translate-x-1/2"
          />

          <ol className="space-y-8">
            {experiences.map((exp, i) => {
              const onLeft = i % 2 === 0;
              const period = formatDateRange(exp.start_date, exp.end_date, exp.is_current);
              return (
                <li key={exp.id} className="relative">
                  <span
                    aria-hidden
                    className="absolute left-4 md:left-1/2 top-6 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-text-primary ring-4 ring-bg-primary"
                  />
                  <motion.div
                    initial={{ opacity: 0, x: onLeft ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={cn(
                      'pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-10'
                    )}
                  >
                    <div className={cn(onLeft ? 'md:order-1' : 'md:order-2', 'md:pr-4 md:pl-4', onLeft ? 'md:text-right' : '')}>
                      <GlassCard className="p-5 inline-block w-full text-left hairline-border">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-heading font-semibold text-sm sm:text-lg text-text-primary leading-tight">
                            {exp.role}
                          </h3>
                          {exp.is_current && <Badge variant="solid" className="shrink-0 text-[9px] sm:text-xs">Current</Badge>}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 text-xs sm:text-sm text-text-secondary mb-2">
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
                          <p className="text-xs sm:text-sm text-text-secondary mb-3 leading-relaxed font-body">
                            {exp.description}
                          </p>
                        )}
                        <ul className="space-y-1 mb-3">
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
                          <div className="flex flex-wrap gap-1">
                            {exp.tech_used.map((t) => (
                              <Badge key={t} variant="outline">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </GlassCard>
                    </div>
                    <div className={cn(onLeft ? 'md:order-2' : 'md:order-1', 'hidden md:block')} />
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
