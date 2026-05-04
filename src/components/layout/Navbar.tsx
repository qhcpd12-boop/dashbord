'use client';

import { useSettings } from '@/hooks/useSettings';
import Link from 'next/link';

export default function Navbar() {
  // 💡 [추가 과제 5] 커스텀 훅에서 상태와 핸들러 함수들을 가져오세요.
  const { theme, lang, handleToggleTheme, handleSetLanguage } = useSettings();

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', gap: '10px' }}>
      <button onClick={handleToggleTheme}>모드: {theme}</button>
      <button onClick={() => handleSetLanguage('ko')}>KO</button>
      <button onClick={() => handleSetLanguage('en')}>EN</button>
      
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '15px' }}>
        <Link href="/">홈</Link>
        <Link href="/about">소개</Link>
      </div>
    </nav>
  );
}
