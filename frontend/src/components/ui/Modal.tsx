import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { cn } from '@/utils/cn';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Center on all screen sizes; default lifts from bottom on mobile. */
  align?: 'center' | 'bottom';
  className?: string;
}

const sizeMap = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-3xl',
  xl: 'max-w-5xl',
};

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  align = 'bottom',
  className,
}: ModalProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <div
            className={cn(
              'fixed inset-0 z-50 flex justify-center p-3 sm:p-4 pointer-events-none',
              align === 'center' ? 'items-center' : 'items-end sm:items-center'
            )}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={title}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={cn(
                'themed-scrollbar glass-card w-full max-w-[calc(100vw-1.5rem)] pointer-events-auto rounded-2xl sm:rounded-[var(--radius-glass,20px)]',
                'p-4 sm:p-5 md:p-6 max-h-[min(85vh,100dvh)] overflow-y-auto',
                sizeMap[size],
                className
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                {title ? (
                  <h2 className="text-lg sm:text-xl font-light tracking-tight leading-snug pr-2">
                    {title}
                  </h2>
                ) : (
                  <span className="sr-only">Dialog</span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="shrink-0 h-8 w-8 inline-flex items-center justify-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/10 transition-colors"
                >
                  <FiX size={16} />
                </button>
              </div>
              {children}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
