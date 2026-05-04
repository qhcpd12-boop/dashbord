import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { toggleTheme, setLanguage } from '@/store/settingsSlice';
import { UserSettings } from '@/types/settings';

export const useSettings = () => {
  // 💡 [추가 과제 1] 리덕스의 dispatch 기능을 가져오세요.
  const dispatch = useDispatch<AppDispatch>();

  // 💡 [추가 과제 2] 리덕스 스토어에서 theme과 lang 상태를 선택하세요.
  const { theme, lang } = useSelector((state: RootState) => state.settings);

  // 컴포넌트에서 바로 사용할 수 있는 핸들러 함수들을 정의합니다.
  return {
    theme,
    lang,
    // 💡 [추가 과제 3] 테마를 토글하는 dispatch 함수를 실행하는 함수를 만드세요.
    handleToggleTheme: () => dispatch(toggleTheme()),
    
    // 💡 [추가 과제 4] 언어를 변경하는 dispatch 함수를 실행하세요. (인자로 새 언어를 받음)
    handleSetLanguage: (newLang: UserSettings['lang']) => dispatch(setLanguage(newLang)),
  };
};
