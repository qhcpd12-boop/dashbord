'use client';

import { useSettings } from '../../hooks/useSettings';

export default function AboutPage() {
  const { lang } = useSettings();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">
        {lang === 'ko' ? '소개 페이지' : 'About Page'}
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300">
        {lang === 'ko' 
          ? '이 페이지는 다크모드와 언어 설정이 전역적으로 어떻게 반영되는지 테스트하는 용도입니다.' 
          : 'This page is used to test how dark mode and language settings are applied globally.'}
      </p>
      
      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-800 dark:text-blue-200">
        <p className="font-medium">
          {lang === 'ko' 
            ? '💡 상단 네비게이션의 테마/언어 버튼을 클릭해보세요. 모든 페이지에서 상태가 유지됩니다.' 
            : '💡 Try clicking the theme/language buttons in the top navigation. The state is maintained across all pages.'}
        </p>
      </div>
    </div>
  );
}
