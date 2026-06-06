import { Seo } from '@/components/layout/Seo';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { PageHeader } from '@/components/layout/PageHeader';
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

      <PageHeader
        className="mb-12"
        title="Gallery"
        description="Snapshots and highlights — hover a photo to see its label."
      />

      <GalleryGrid images={gallery} tileSize="md" />
    </PageWrapper>
  );
};

export default Gallery;
