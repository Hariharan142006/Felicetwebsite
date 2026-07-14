'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Determine theme based on pathname
    let themeClass = '';

    if (pathname.includes('/our-businesses/construction-management')) {
      themeClass = 'theme-construction-management';
    } else if (pathname.includes('/our-businesses/construction')) {
      themeClass = 'theme-construction';
    } else if (pathname.includes('/our-businesses/wind-energy')) {
      themeClass = 'theme-wind-energy';
    } else if (pathname.includes('/our-businesses/network-infrastructure')) {
      themeClass = 'theme-network-infrastructure';
    } else if (pathname.includes('/our-businesses/av-multimedia')) {
      themeClass = 'theme-av-multimedia';
    }

    // Remove old themes
    document.documentElement.classList.remove(
      'theme-construction',
      'theme-wind-energy',
      'theme-network-infrastructure',
      'theme-av-multimedia',
      'theme-construction-management'
    );

    // Apply new theme to <html> if valid
    if (themeClass) {
      document.documentElement.classList.add(themeClass);
    }
  }, [pathname]);

  return <>{children}</>;
}
