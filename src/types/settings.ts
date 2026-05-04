export type Theme = 'light' | 'dark';
export type Lang = 'ko' | 'en';

export interface UserSettings {
  theme: Theme;
  lang: Lang;
}
