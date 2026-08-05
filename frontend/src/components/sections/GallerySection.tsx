import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useGallery } from '@/hooks/useGallery';
import { GalleryGrid } from '@/components/sections/GalleryGrid';

export const GallerySection = () => {
  const { data: gallery } = useGallery();
  const safeGallery = Array.isArray(gallery) ? gallery : [];
  const preview = safeGallery.slice(0, 4);

  return (
    <section id="gallery" className="relative px-4 md:px-6 py-20 border-t border-glass-border">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-2"
          >
            <div className="mono-label flex items-center gap-2">
              <span>04</span>
              <span className="text-text-muted">—</span>
              <span>gallery & moments</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Visual Highlights
            </h2>
          </motion.div>

          {gallery.length > 0 && (
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
            >
              all photos <FiArrowRight size={12} />
            </Link>
          )}
        </div>

        <GalleryGrid images={preview} />
      </div>
    </section>
  );
};
