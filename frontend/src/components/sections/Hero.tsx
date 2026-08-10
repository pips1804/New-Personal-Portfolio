import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMapPin, FiMail } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useSettings } from '@/hooks/useSettings';

const DEFAULT_HEADLINES = [
  'full-stack engineer',
  'interface craftsman',
  'database whisperer',
  'product-minded builder',
];

const parseHeadlines = (title: string | null | undefined): string[] => {
  if (!title?.trim()) return DEFAULT_HEADLINES;
  if (title.includes('|')) {
    const parts = title.split('|').map((s) => s.trim().toLowerCase()).filter(Boolean);
    return parts.length > 0 ? parts : DEFAULT_HEADLINES;
  }
  return [title.trim().toLowerCase()];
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

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center overflow-hidden px-4 md:px-6 pt-20 sm:pt-24 pb-12 sm:pb-16"
    >
      {/* Signature Halftone Dot Motif Backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 halftone-bg opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center flex flex-col items-center gap-4 sm:gap-6">
        {/* Micro-label Header Tag */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center"
        >
          <span className="badge-inverted text-[9px] sm:text-[10px]">
            ● Building &amp; learning
          </span>
          <span className="mono-label flex items-center gap-1 text-[9px] sm:text-[10px]">
            <FiMapPin size={11} /> Philippines
          </span>
        </motion.div>

        {/* Profile Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <GlassCard className="h-24 w-24 sm:h-28 sm:w-28 md:h-36 md:w-36 rounded-full overflow-hidden p-0 border border-glass-border shadow-md">
            {settings.profile_image ? (
              <img
                src={settings.profile_image}
                alt={settings.full_name ?? 'Profile'}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-white/[0.04] flex items-center justify-center font-display text-3xl sm:text-4xl text-text-primary">
                {settings.full_name?.[0] ?? 'J'}
              </div>
            )}
          </GlassCard>
        </motion.div>

        {/* Main Title (Geist font, lowercase / clean) */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-heading text-3xl sm:text-5xl md:text-7xl tracking-tight leading-[1.1] max-w-3xl"
        >
          hi, i'm <span className="font-mono text-text-muted italic">{settings.full_name?.toLowerCase()}</span>
        </motion.h1>

        {/* Typewriter Terminal Role (Geist Mono Register) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-8 inline-flex items-center font-mono text-xs sm:text-sm text-text-secondary bg-white/[0.03] px-4 py-1.5 rounded-md border border-glass-border"
        >
          <span className="text-text-muted mr-2">&gt;</span>
          <span aria-live="polite">{role}</span>
          <span className="ml-1 inline-block w-[2px] h-4 bg-text-primary animate-pulse" aria-hidden />
        </motion.div>

        {/* Short Bio */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-2xl text-sm sm:text-base text-text-secondary leading-relaxed font-body"
        >
          {settings.bio_short}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-2"
        >
          <Button size="md" onClick={scrollToProjects}>
            View Projects ↗
          </Button>
          <Button size="md" variant="glass" leftIcon={<FiMail size={13} />} onClick={scrollToContact}>
            Contact Me
          </Button>
          {settings.resume_url && (
            <Button
              size="md"
              variant="glass"
              leftIcon={<FiDownload size={13} />}
              onClick={() => window.open(settings.resume_url!, '_blank')}
            >
              Resume CV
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
        <FiArrowDown size={16} />
      </motion.button>
    </section>
  );
};
