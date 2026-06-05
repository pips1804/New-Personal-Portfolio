import { useEffect } from 'react';
import { AppRouter } from '@/router/AppRouter';
import { useThemeStore } from '@/store/themeStore';

function App() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <AppRouter />;
}

export default App;
