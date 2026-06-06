import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useGallery } from '@/hooks/useGallery';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import {
  GalleryGrid,
  GALLERY_PREVIEW_COUNT,
  GALLERY_PREVIEW_COUNT_MOBILE,
} from '@/components/sections/GalleryGrid';

export const GallerySection = () => {
  const { data: gallery } = useGallery();
  const isMobile = useMediaQuery('(max-width: 639px)');
  const previewCount = isMobile ? GALLERY_PREVIEW_COUNT_MOBILE : GALLERY_PREVIEW_COUNT;
  const preview = gallery.slice(0, previewCount);
  const hasMore = gallery.length > previewCount;

  return (
    <section id="gallery" className="relative px-4 md:px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-5xl tracking-tight"
          >
            Gallery
          </motion.h2>
          {(hasMore || gallery.length > 0) && (
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              View all photos <FiArrowRight size={14} />
            </Link>
          )}
        </div>

        <GalleryGrid images={preview} tileSize="md" />
      </div>
    </section>
  );
};
