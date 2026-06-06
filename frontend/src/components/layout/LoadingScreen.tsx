import { motion } from 'framer-motion';
import { Spinner } from '@/components/ui/Spinner';

export const LoadingScreen = () => (
  <div
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-bg-primary"
    role="status"
    aria-live="polite"
    aria-label="Loading portfolio"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="glass-navbar flex flex-col items-center gap-5 px-10 py-8"
    >
      <span className="font-display text-3xl tracking-tight">JP</span>
      <Spinner size="lg" className="text-text-secondary" />
      <p className="text-sm text-text-muted">Loading portfolio…</p>
    </motion.div>
  </div>
);
