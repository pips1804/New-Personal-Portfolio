import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { bootstrapPublicContent, isPublicContentReady } from '@/lib/contentBootstrap';
import { LoadingScreen } from '@/components/layout/LoadingScreen';

interface Props {
  children: ReactNode;
}

export const AppBootstrap = ({ children }: Props) => {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');
  const [ready, setReady] = useState(() => isAdminRoute || isPublicContentReady());

  useEffect(() => {
    if (isAdminRoute) {
      setReady(true);
      return;
    }

    if (isPublicContentReady()) {
      setReady(true);
      return;
    }

    let cancelled = false;
    setReady(false);

    void bootstrapPublicContent().finally(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [isAdminRoute]);

  if (!ready) return <LoadingScreen />;
  return children;
};
