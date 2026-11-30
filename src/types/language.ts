export type LanguageId = 'en' | 'ja' | 'ko' | 'zh' | 'de';

export interface LanguageRealm {
  id: LanguageId;
  name: string;
  nativeName: string;
  code: string;
  status: 'active' | 'locked';
  badge: string;
  description: string;
  supportedExams: string[];
  bannerSubtitle: string;
  colorScheme: {
    primary: string;
    border: string;
    glow: string;
  };
}
