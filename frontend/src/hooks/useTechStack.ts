import { useMemo } from 'react';
import { useRemoteData } from './useRemoteData';
import { techService } from '@/services/techService';
import { mockTech } from '@/utils/mockData';
import type { Technology } from '@shared/types/tech';

export const useTechStack = () => {
  const fetcher = useMemo(() => () => techService.list(), []);
  return useRemoteData<Technology[]>({
    fetcher,
    fallback: mockTech,
    fallbackOnEmpty: true,
    cacheKey: 'tech:list',
  });
};
