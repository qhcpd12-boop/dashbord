'use client';

import { useSettings } from '../../hooks/useSettings';

export default function HomePage() {
  const { lang } = useSettings();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">
        {lang === 'ko' ? '홈페이지에 오신 것을 환영합니다!' : 'Welcome to the Homepage!'}
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300">
        {lang === 'ko' 
          ? '이 대시보드는 전역 상태 관리와 정적 타이핑의 기초를 보여주는 프로젝트입니다.' 
          : 'This dashboard is a project demonstrating global state management and static typing fundamentals.'}
      </p>
      
      <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mt-4">
        <h2 className="text-xl font-semibold mb-2">
          {lang === 'ko' ? '구현된 기능 목록' : 'Implemented Features'}
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
          <li>{lang === 'ko' ? 'TypeScript를 활용한 인터페이스 정의' : 'Interface definitions using TypeScript'}</li>
          <li>{lang === 'ko' ? 'Redux Toolkit을 이용한 상태 관리' : 'State management with Redux Toolkit'}</li>
          <li>{lang === 'ko' ? 'Next.js App Router를 활용한 라우팅' : 'Routing utilizing Next.js App Router'}</li>
          <li>{lang === 'ko' ? 'Custom Hook (useSettings) 기반 구조 개선' : 'Structure improvement using Custom Hook'}</li>
        </ul>
      </div>
    </div>
  );
}
