import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useSettings } from '@/hooks/useSettings';

const STATS = [
  { value: '3+', label: 'YEARS IN IT' },
  { value: '8+', label: 'PROJECTS BUILT' },
  { value: '14+', label: 'TECHNOLOGIES' },
  { value: '∞', label: 'COFFEE CUPS' },
];

export const About = () => {
  const { data: settings } = useSettings();
  return (
    <section id="about" className="relative px-4 md:px-6 py-20 border-t border-glass-border">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Numbered Section Marker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mono-label flex items-center gap-2"
        >
          <span>01</span>
          <span className="text-text-muted">—</span>
          <span>about me</span>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7 space-y-4"
          >
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Crafting thoughtful digital interfaces and solid web engineering
            </h2>

            <p className="font-serif text-text-secondary leading-relaxed text-base sm:text-lg">
              {settings.bio_long}
            </p>

            <p className="font-body text-xs sm:text-sm text-text-muted leading-relaxed">
              Based in Bulacan, Philippines — always learning, building, and exploring how thoughtful interfaces and precise engineering work together.
            </p>

            <div className="pt-2">
              {settings.resume_url && (
                <Button
                  variant="glass"
                  size="sm"
                  leftIcon={<FiDownload size={13} />}
                  onClick={() => window.open(settings.resume_url!, '_blank')}
                >
                  Download Resume ↗
                </Button>
              )}
            </div>
          </motion.div>

          {/* Stats Grid with Hairline Cell Dividers */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
            className="md:col-span-5 grid grid-cols-2 gap-px bg-glass-border rounded-xl overflow-hidden border border-glass-border"
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <GlassCard className="p-5 text-center !rounded-none bg-bg-primary h-full flex flex-col justify-center">
                  <div className="font-mono text-3xl font-bold tracking-tight text-text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="mono-label text-[9px] text-text-muted">
                    {stat.label}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
