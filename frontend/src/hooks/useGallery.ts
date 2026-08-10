import { useEffect } from 'react';
import { useContentStore } from '@/store/contentStore';
import { galleryService } from '@/services/galleryService';

export const useGallery = () => {
  const storeGallery = useContentStore((s) => s.gallery);
  const setGallery = useContentStore((s) => s.setGallery);

  useEffect(() => {
    let cancelled = false;
    galleryService
      .list()
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setGallery(data);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [setGallery]);

  return {
    data: storeGallery,
    isLoading: false,
  };
};
