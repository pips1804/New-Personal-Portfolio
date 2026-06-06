import { experienceService } from '@/services/experienceService';
import { galleryService } from '@/services/galleryService';
import { projectService } from '@/services/projectService';
import { settingsService } from '@/services/settingsService';
import { techService } from '@/services/techService';
import { shouldUseMockFallback } from '@/utils/apiConfig';
import {
  emptySettings,
  mockExperiences,
  mockGallery,
  mockProjects,
  mockSettings,
  mockTech,
} from '@/utils/mockData';
import { PUBLIC_CONTENT_CACHE_KEYS } from './contentCacheKeys';
import {
  hasFreshCacheKeys,
  REMOTE_DATA_STALE_MS,
  setCacheEntry,
} from './remoteDataCache';

const isEmpty = (value: unknown): boolean => {
  if (value == null) return true;
  if (Array.isArray(value) && value.length === 0) return true;
  return false;
};

/** Prefetch all public content in parallel and warm the client cache. */
export const bootstrapPublicContent = async (): Promise<void> => {
  if (hasFreshCacheKeys(PUBLIC_CONTENT_CACHE_KEYS, REMOTE_DATA_STALE_MS)) {
    return;
  }

  const useMock = shouldUseMockFallback();

  const tasks: Array<Promise<void>> = [
    (async () => {
      try {
        const data = (await settingsService.get()) ?? (useMock ? mockSettings : emptySettings);
        setCacheEntry('settings:get', data, false);
      } catch {
        setCacheEntry('settings:get', useMock ? mockSettings : emptySettings, useMock);
      }
    })(),
    (async () => {
      try {
        const data = await projectService.list();
        if (useMock && isEmpty(data)) {
          setCacheEntry('projects:list', mockProjects, true);
        } else {
          setCacheEntry('projects:list', data, false);
        }
      } catch {
        setCacheEntry('projects:list', useMock ? mockProjects : [], useMock);
      }
    })(),
    (async () => {
      try {
        const data = await projectService.listFeatured();
        const featuredFallback = mockProjects.filter((p) => p.is_featured);
        if (useMock && isEmpty(data)) {
          setCacheEntry('projects:featured', featuredFallback, true);
        } else {
          setCacheEntry('projects:featured', data, false);
        }
      } catch {
        setCacheEntry(
          'projects:featured',
          useMock ? mockProjects.filter((p) => p.is_featured) : [],
          useMock
        );
      }
    })(),
    (async () => {
      try {
        const data = await techService.list();
        if (useMock && isEmpty(data)) {
          setCacheEntry('tech:list', mockTech, true);
        } else {
          setCacheEntry('tech:list', data, false);
        }
      } catch {
        setCacheEntry('tech:list', useMock ? mockTech : [], useMock);
      }
    })(),
    (async () => {
      try {
        const data = await experienceService.list();
        if (useMock && isEmpty(data)) {
          setCacheEntry('experiences:list', mockExperiences, true);
        } else {
          setCacheEntry('experiences:list', data, false);
        }
      } catch {
        setCacheEntry('experiences:list', useMock ? mockExperiences : [], useMock);
      }
    })(),
    (async () => {
      try {
        const data = await galleryService.list();
        if (useMock && isEmpty(data)) {
          setCacheEntry('gallery:list', mockGallery, true);
        } else {
          setCacheEntry('gallery:list', data, false);
        }
      } catch {
        setCacheEntry('gallery:list', useMock ? mockGallery : [], useMock);
      }
    })(),
  ];

  await Promise.all(tasks);
};

export const isPublicContentReady = (): boolean =>
  hasFreshCacheKeys(PUBLIC_CONTENT_CACHE_KEYS, REMOTE_DATA_STALE_MS);
