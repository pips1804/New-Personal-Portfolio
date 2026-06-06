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
    <section id="experience" className="relative px-4 md:px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl tracking-tight mb-16"
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* Vertical timeline rail */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-4 md:left-1/2 w-px bg-glass-border md:-translate-x-1/2"
          />

          <ol className="space-y-10">
            {experiences.map((exp, i) => {
              const onLeft = i % 2 === 0;
              const period = formatDateRange(exp.start_date, exp.end_date, exp.is_current);
              return (
                <li key={exp.id} className="relative">
                  <span
                    aria-hidden
                    className="absolute left-4 md:left-1/2 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-text-primary ring-4 ring-bg-primary"
                  />
                  <motion.div
                    initial={{ opacity: 0, x: onLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className={cn(
                      'pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-10'
                    )}
                  >
                    <div className={cn(onLeft ? 'md:order-1' : 'md:order-2', 'md:pr-4 md:pl-4', onLeft ? 'md:text-right' : '')}>
                      <GlassCard className="p-6 inline-block w-full text-left">
                        <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                          <h3 className="font-heading font-semibold text-lg">
                            {exp.role}
                          </h3>
                          {exp.is_current && <Badge variant="solid">Current</Badge>}
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary text-sm mb-1">
                          <span className="font-medium">{exp.company}</span>
                          {exp.company_url && (
                            <a
                              href={exp.company_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${exp.company} website`}
                              className="text-text-muted hover:text-text-primary"
                            >
                              <FiExternalLink size={12} />
                            </a>
                          )}
                        </div>
                        {period && (
                          <p className="font-mono text-xs text-text-muted mb-4">{period}</p>
                        )}
                        {exp.description && (
                          <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                            {exp.description}
                          </p>
                        )}
                        <ul className="space-y-1.5 mb-4">
                          {exp.achievements.map((a) => (
                            <li
                              key={a}
                              className="text-sm text-text-secondary flex gap-2 leading-relaxed"
                            >
                              <span className="text-text-muted shrink-0">·</span>
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                        {exp.tech_used.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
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
