import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { GalleryImage } from '@shared/types/gallery';

export const GALLERY_PREVIEW_COUNT = 4;
export const GALLERY_PREVIEW_COUNT_MOBILE = 6;

interface GalleryGridProps {
  images: GalleryImage[];
  /** Fixed tile size (square). */
  tileSize?: 'sm' | 'md';
  className?: string;
  enableLightbox?: boolean;
}

const tileSizeClass = {
  sm: cn(
    'aspect-square w-full rounded-xl',
    'sm:aspect-auto sm:h-48 sm:w-48 sm:shrink-0 sm:rounded-2xl'
  ),
  md: cn(
    'aspect-square w-full rounded-xl',
    'sm:aspect-auto sm:h-56 sm:w-56 md:h-60 md:w-60 sm:shrink-0 sm:rounded-2xl'
  ),
};

export const GalleryGrid = ({
  images,
  tileSize = 'md',
  className,
  enableLightbox = true,
}: GalleryGridProps) => {
  const [active, setActive] = useState<GalleryImage | null>(null);
  const size = tileSizeClass[tileSize];

  if (images.length === 0) {
    return (
      <p className="text-center text-text-muted py-12">
        No photos yet — check back soon.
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
          'grid grid-cols-3 gap-2 max-sm:max-w-full',
          'sm:flex sm:flex-wrap sm:justify-center sm:gap-4',
          className
        )}
      >
        {images.map((img, i) => {
          const label = img.title?.trim() || img.alt_text?.trim() || `Photo ${i + 1}`;
          return (
            <motion.button
              key={img.id}
              type="button"
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
              whileHover={{ y: -4 }}
              onClick={() => enableLightbox && setActive(img)}
              className={cn(
                'group relative shrink-0 overflow-hidden rounded-2xl',
                'border border-glass-border bg-white/[0.03]',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30',
                size,
                !enableLightbox && 'cursor-default'
              )}
              aria-label={label}
            >
              {img.image_url ? (
                <img
                  src={img.image_url}
                  alt={img.alt_text ?? label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div
                  className="h-full w-full flex items-center justify-center font-display text-lg sm:text-3xl text-text-muted/50"
                  style={{
                    background: `linear-gradient(135deg, hsl(${i * 40} 30% 50% / 0.12), hsl(${i * 40 + 60} 30% 30% / 0.12))`,
                  }}
                >
                  {i + 1}
                </div>
              )}
              <div
                className={cn(
                  'absolute inset-0 flex items-end justify-center p-1.5 sm:p-3',
                  'bg-gradient-to-t from-black/70 via-black/20 to-transparent',
                  'opacity-0 group-hover:opacity-100 transition-opacity duration-300'
                )}
              >
                <span className="text-white text-[10px] sm:text-sm font-medium text-center line-clamp-2">
                  {label}
                </span>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {enableLightbox && active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute top-4 right-4 h-10 w-10 rounded-full glass-card flex items-center justify-center text-white"
            >
              <FiX size={18} />
            </button>
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              {active.image_url ? (
                <img
                  src={active.image_url}
                  alt={active.alt_text ?? active.title ?? ''}
                  className="max-w-full max-h-[75vh] rounded-2xl object-contain"
                />
              ) : null}
              {(active.title || active.alt_text) && (
                <p className="text-white/90 text-sm font-medium text-center">
                  {active.title ?? active.alt_text}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
