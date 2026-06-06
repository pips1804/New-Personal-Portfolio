import { useMemo } from 'react';
import { useRemoteData } from './useRemoteData';
import { settingsService } from '@/services/settingsService';
import { mockSettings, emptySettings } from '@/utils/mockData';
import type { SiteSettings } from '@shared/types/settings';

export const useSettings = () => {
  const fetcher = useMemo(
    () => async () => (await settingsService.get()) ?? mockSettings,
    []
  );
  return useRemoteData<SiteSettings>({
    fetcher,
    fallback: mockSettings,
    placeholder: emptySettings,
    cacheKey: 'settings:get',
  });
};
