import { useEffect } from 'react';
import { useContentStore } from '@/store/contentStore';
import { techService } from '@/services/techService';

export const useTechStack = () => {
  const storeTechs = useContentStore((s) => s.technologies);
  const setTechs = useContentStore((s) => s.setTechnologies);

  useEffect(() => {
    let cancelled = false;
    techService
      .list()
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setTechs(data);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [setTechs]);

  return {
    data: storeTechs,
    isLoading: false,
  };
};
