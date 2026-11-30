import type { Language } from './i18n';

export function getApplicationTitle(language: Language) {
  return language === 'en' ? 'SoGia - Smart Price Comparison' : 'SoGia - So sánh giá thông minh';
}
