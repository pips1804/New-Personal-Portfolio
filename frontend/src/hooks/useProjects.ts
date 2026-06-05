import { useMemo } from 'react';
import { useRemoteData } from './useRemoteData';
import { projectService } from '@/services/projectService';
import { mockProjects } from '@/utils/mockData';
import type { Project } from '@shared/types/project';

export const useProjects = () => {
  const fetcher = useMemo(() => () => projectService.list(), []);
  return useRemoteData<Project[]>({
    fetcher,
    fallback: mockProjects,
    fallbackOnEmpty: true,
    cacheKey: 'projects:list',
  });
};

export const useFeaturedProjects = () => {
  const fetcher = useMemo(() => () => projectService.listFeatured(), []);
  return useRemoteData<Project[]>({
    fetcher,
    fallback: mockProjects.filter((p) => p.is_featured),
    fallbackOnEmpty: true,
    cacheKey: 'projects:featured',
  });
};
