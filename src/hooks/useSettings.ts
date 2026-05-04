import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { toggleTheme, toggleLang, setTheme, setLang } from '../store/settingsSlice';
import { Theme, Lang } from '../types/settings';

export const useSettings = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme, lang } = useSelector((state: RootState) => state.settings);

  return {
    theme,
    lang,
    toggleTheme: () => dispatch(toggleTheme()),
    toggleLang: () => dispatch(toggleLang()),
    setTheme: (t: Theme) => dispatch(setTheme(t)),
    setLang: (l: Lang) => dispatch(setLang(l)),
  };
};
