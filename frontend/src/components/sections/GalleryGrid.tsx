import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/utils/cn';
import type { GalleryImage } from '@shared/types/gallery';

interface GalleryGridProps {
  images: GalleryImage[];
  tileSize?: 'sm' | 'md';
  className?: string;
  enableLightbox?: boolean;
}

// Preset subtle organic rotation angles per card (matching bryl-minimal zine aesthetic)
const TILT_ANGLES = [
  'rotate-[-1.5deg]',
  'rotate-[1.8deg]',
  'rotate-[-0.8deg]',
  'rotate-[2.2deg]',
  'rotate-[-1.2deg]',
  'rotate-[1.4deg]',
];

export const GalleryGrid = ({
  images,
  className,
  enableLightbox = true,
}: GalleryGridProps) => {
  const [active, setActive] = useState<GalleryImage | null>(null);

  if (images.length === 0) {
    return (
      <p className="text-center text-text-muted py-12 font-mono text-xs uppercase tracking-wider">
        No photos or certifications yet — check back soon.
      </p>
    );
  }

  return (
    <>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.06 } },
        }}
        className={cn(
          'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-6 py-2 sm:py-4',
          className
        )}
      >
        {images.map((img, i) => {
          const title = img.title?.trim() || img.alt_text?.trim() || `Moment ${i + 1}`;
          const categoryTag = (img.alt_text?.trim() || 'MOMENT').toUpperCase();
          const tiltClass = TILT_ANGLES[i % TILT_ANGLES.length];

          return (
            <motion.div
              key={img.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
              className="relative group"
            >
              <GlassCard
                onClick={() => enableLightbox && setActive(img)}
                className={cn(
                  'p-3 sm:p-5 hairline-border flex flex-col justify-between text-center min-h-[175px] sm:min-h-[210px] aspect-[4/3] w-full rounded-xl sm:rounded-2xl cursor-pointer select-none relative overflow-hidden bg-neutral-50 dark:bg-black/80 shadow-md transition-all duration-300',
                  'hover:rotate-0 hover:scale-[1.03] hover:z-20 hover:shadow-xl',
                  tiltClass
                )}
              >
                {/* Theme-aware Dimmed Cover Image Background */}
                {img.image_url ? (
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                      src={img.image_url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-15 dark:opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-50/98 via-neutral-50/80 to-neutral-50/40 dark:from-black/95 dark:via-black/80 dark:to-black/50" />
                  </div>
                ) : (
                  <div className="absolute inset-0 z-0 halftone-bg opacity-30" />
                )}

                {/* High Contrast Foreground Content */}
                <div className="relative z-10 flex flex-col justify-between h-full w-full space-y-1">
                  {/* Category Tag Header — Single line whitespace-nowrap/truncate on mobile */}
                  <div className="flex justify-center w-full">
                    <span className="mono-label text-[8px] sm:text-[9px] text-neutral-950 dark:text-white/80 uppercase tracking-wider py-0.5 px-2 rounded-full border border-neutral-400 dark:border-white/15 bg-neutral-200/90 dark:bg-black/40 font-bold shadow-2xs truncate max-w-[95%]">
                      {categoryTag}
                    </span>
                  </div>

                  {/* Centered Title */}
                  <div className="my-auto py-1 sm:py-2">
                    <h3 className="font-display font-extrabold text-xs sm:text-base text-neutral-950 dark:text-white leading-snug line-clamp-2">
                      {title}
                    </h3>
                  </div>

                  {/* Bottom Bracket Action Pill */}
                  <div className="pt-1.5 border-t border-neutral-300 dark:border-white/15 w-full flex justify-center shrink-0">
                    <span className="mono-label text-[8px] sm:text-[9px] text-neutral-950 dark:text-white/80 group-hover:bg-neutral-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all inline-flex items-center gap-1 py-0.5 sm:py-1 px-2.5 sm:px-3 border border-neutral-400 dark:border-white/20 rounded-full bg-neutral-200/90 dark:bg-black/40 font-bold shadow-2xs whitespace-nowrap">
                      ⟨ VIEW PHOTO ⟩
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {enableLightbox && active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute top-4 right-4 h-10 w-10 rounded-full glass-card flex items-center justify-center text-white border border-glass-border"
            >
              <FiX size={18} />
            </button>
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-4 p-4 glass-card rounded-2xl hairline-border"
              onClick={(e) => e.stopPropagation()}
            >
              {active.image_url ? (
                <img
                  src={active.image_url}
                  alt={active.alt_text ?? active.title ?? ''}
                  className="max-w-full max-h-[70vh] rounded-xl object-contain"
                />
              ) : null}
              <div className="text-center space-y-1">
                <p className="text-white text-base font-bold font-display">
                  {active.title ?? active.alt_text}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
