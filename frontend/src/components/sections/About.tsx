import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useSettings } from '@/hooks/useSettings';

const STATS = [
  { value: '3+', label: 'Years in IT' },
  { value: '8+', label: 'Projects Built' },
  { value: '14+', label: 'Technologies' },
  { value: '∞', label: 'Cups of coffee' },
];

export const About = () => {
  const { data: settings } = useSettings();
  return (
    <section id="about" className="relative px-4 md:px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl tracking-tight mb-6"
        >
          About me
        </motion.h2>

        <div className="grid md:grid-cols-5 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-3 space-y-4"
          >
            <p className="text-text-secondary leading-relaxed text-lg">
              {settings.bio_long}
            </p>
            <p className="text-text-muted leading-relaxed">
              Based in Bulacan, Philippines — always learning, building, and exploring
              how thoughtful interfaces and solid engineering can work together.
            </p>
            <div className="pt-4">
              {settings.resume_url && (
                <Button
                  variant="glass"
                  leftIcon={<FiDownload size={14} />}
                  onClick={() => window.open(settings.resume_url!, '_blank')}
                >
                  Download Resume
                </Button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
            }}
            className="md:col-span-2 grid grid-cols-2 gap-4"
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <GlassCard className="p-6 text-center">
                  <div className="font-display text-4xl tracking-tight mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-text-muted">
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
