import { useMemo } from 'react';
import { useRemoteData } from './useRemoteData';
import { galleryService } from '@/services/galleryService';
import { mockGallery } from '@/utils/mockData';
import type { GalleryImage } from '@shared/types/gallery';

export const useGallery = () => {
  const fetcher = useMemo(() => () => galleryService.list(), []);
  return useRemoteData<GalleryImage[]>({
    fetcher,
    fallback: mockGallery,
    fallbackOnEmpty: true,
    cacheKey: 'gallery:list',
  });
};
