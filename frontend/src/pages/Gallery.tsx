import { motion } from 'framer-motion';
import { Seo } from '@/components/layout/Seo';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { GalleryGrid } from '@/components/sections/GalleryGrid';
import { useGallery } from '@/hooks/useGallery';

const Gallery = () => {
  const { data: gallery } = useGallery();

  return (
    <PageWrapper>
      <Seo
        title="Gallery"
        description="A collection of photos and moments."
      />

      <header className="mb-12">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-5xl md:text-6xl tracking-tight"
        >
          Gallery
        </motion.h1>
        <p className="mt-4 text-text-secondary max-w-2xl">
          Snapshots and highlights — hover a photo to see its label.
        </p>
      </header>

      <GalleryGrid images={gallery} tileSize="md" />
    </PageWrapper>
  );
};

export default Gallery;
