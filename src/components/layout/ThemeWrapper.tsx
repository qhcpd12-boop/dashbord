'use client';

import { useEffect } from 'react';
import { useSettings } from '../../hooks/useSettings';

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useSettings();

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  return <>{children}</>;
}
