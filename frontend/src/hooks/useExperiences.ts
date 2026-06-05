import { useMemo } from 'react';
import { useRemoteData } from './useRemoteData';
import { experienceService } from '@/services/experienceService';
import { mockExperiences } from '@/utils/mockData';
import type { Experience } from '@shared/types/experience';

export const useExperiences = () => {
  const fetcher = useMemo(() => () => experienceService.list(), []);
  return useRemoteData<Experience[]>({
    fetcher,
    fallback: mockExperiences,
    fallbackOnEmpty: true,
    cacheKey: 'experiences:list',
  });
};
