'use client';

import Link from 'next/link';
import { useSettings } from '../../hooks/useSettings';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { theme, lang, toggleTheme, toggleLang } = useSettings();
  const pathname = usePathname();

  const getLinkClass = (path: string) => {
    return pathname === path
      ? "text-blue-500 font-bold"
      : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white";
  };

  return (
    <nav className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="flex gap-4 items-center">
        <Link href="/home" className="font-bold text-xl tracking-tight">
          Dashboard
        </Link>
        <div className="flex gap-3 ml-4 text-sm">
          <Link href="/home" className={getLinkClass('/home')}>Home</Link>
          <Link href="/about" className={getLinkClass('/about')}>About</Link>
        </div>
      </div>
      
      <div className="flex gap-3">
        <button 
          onClick={toggleTheme}
          className="px-3 py-1.5 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
        <button 
          onClick={toggleLang}
          className="px-3 py-1.5 rounded-md bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors text-sm font-medium"
        >
          {lang === 'ko' ? '🌐 한국어' : '🌐 English'}
        </button>
      </div>
    </nav>
  );
}
