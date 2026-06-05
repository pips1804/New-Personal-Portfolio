import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useSettings } from '@/hooks/useSettings';

const DEFAULT_HEADLINES = [
  'Full-stack engineer',
  'Interface craftsman',
  'Database whisperer',
  'Product-minded builder',
];

/** Split admin "Title / headline" into typewriter lines (use | between phrases). */
const parseHeadlines = (title: string | null | undefined): string[] => {
  if (!title?.trim()) return DEFAULT_HEADLINES;
  if (title.includes('|')) {
    const parts = title.split('|').map((s) => s.trim()).filter(Boolean);
    return parts.length > 0 ? parts : DEFAULT_HEADLINES;
  }
  return [title.trim()];
};

const useTypewriter = (words: string[], speed = 70, hold = 1600) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setText(words[wordIndex]);
      return;
    }
    const current = words[wordIndex];
    const delta = deleting ? speed / 2 : speed;
    const timeout = window.setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          window.setTimeout(() => setDeleting(true), hold);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, delta);
    return () => window.clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, hold, reduced]);

  return text;
};

export const Hero = () => {
  const { data: settings } = useSettings();
  const headlines = useMemo(() => parseHeadlines(settings.title), [settings.title]);
  const role = useTypewriter(headlines);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 md:px-6 lg:px-10 pt-16 pb-16"
    >
      {/* Ambient background — floating orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute top-1/4 -left-40 h-96 w-96 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.4), transparent 70%)' }}
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-40 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.4), transparent 70%)' }}
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl text-center flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <GlassCard
            glow
            className="h-32 w-32 md:h-40 md:w-40 lg:h-44 lg:w-44 !rounded-full flex items-center justify-center overflow-hidden p-0"
          >
            {settings.profile_image ? (
              <img
                src={settings.profile_image}
                alt={settings.full_name ?? 'Profile'}
                className="h-full w-full object-cover rounded-full"
              />
            ) : (
              <span className="font-display text-6xl tracking-tight text-text-secondary">
                {settings.full_name?.[0] ?? 'J'}
              </span>
            )}
          </GlassCard>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] max-w-5xl"
        >
          Hi, I'm{' '}
          <span className="italic font-light text-text-secondary">
            {settings.full_name}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-8 flex items-center justify-center font-mono text-sm md:text-base lg:text-lg text-text-secondary"
        >
          <span aria-live="polite">{role}</span>
          <span className="ml-1 inline-block w-[2px] h-5 bg-text-secondary animate-pulse" aria-hidden />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed"
        >
          {settings.bio_short}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-4"
        >
          <Button size="lg" onClick={scrollToProjects}>
            View Projects
          </Button>
          {settings.resume_url && (
            <Button
              size="lg"
              variant="glass"
              leftIcon={<FiDownload size={14} />}
              onClick={() => window.open(settings.resume_url!, '_blank')}
            >
              Download Resume
            </Button>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        aria-label="Scroll down"
        onClick={() =>
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-text-muted hover:text-text-primary transition-colors"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FiArrowDown size={18} />
      </motion.button>
    </section>
  );
};
