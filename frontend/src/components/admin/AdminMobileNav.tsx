import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { AdminNavList } from './AdminNavList';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const AdminMobileNav = ({ open, onClose }: Props) => {
  const location = useLocation();

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="fixed inset-y-0 left-0 z-50 w-[min(100vw-3rem,18rem)] md:hidden glass-card flex flex-col p-4 gap-4 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation"
          >
            <div className="flex items-start justify-between gap-3 px-2 pt-1">
              <div>
                <span className="font-display text-2xl tracking-tight">Jhon Paul</span>
                <p className="text-[10px] uppercase tracking-widest text-text-muted">
                  Portfolio Admin
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="h-9 w-9 shrink-0 inline-flex items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            <AdminNavList
              onNavigate={onClose}
              className="themed-scrollbar flex-1 overflow-y-auto"
            />

            <Link
              to="/"
              onClick={onClose}
              className="px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              ← Back to site
            </Link>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
