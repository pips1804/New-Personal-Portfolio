import { Toaster } from 'react-hot-toast';
import { useTheme } from '@/hooks/useTheme';

export const ToastHost = () => {
  const { isDark } = useTheme();
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 3500,
        style: {
          background: isDark ? 'rgba(20,20,20,0.85)' : 'rgba(255,255,255,0.85)',
          color: isDark ? '#f0f0f0' : '#0a0a0a',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
          backdropFilter: 'blur(20px) saturate(180%)',
          borderRadius: '16px',
          fontSize: '14px',
          fontFamily: 'var(--font-body)',
        },
      }}
    />
  );
};
