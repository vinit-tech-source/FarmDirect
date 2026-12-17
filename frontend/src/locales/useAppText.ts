import { useTranslation } from 'react-i18next';
import { PHRASE_DICT } from './phraseDict';

export type AppLang = 'en' | 'hi' | 'mr';

export function resolveAppLang(rawLang?: string): AppLang {
  const raw = (rawLang || 'en').toLowerCase();
  if (raw.startsWith('mr')) return 'mr';
  if (raw.startsWith('hi')) return 'hi';
  return 'en';
}

export function translatePhrase(
  enText: string,
  lang: AppLang,
  vars?: Record<string, string | number>
): string {
  let out = enText;
  if (lang !== 'en') {
    const normalized = enText.replace(/\s+/g, ' ').trim();
    const entry = PHRASE_DICT[normalized];
    if (entry && entry[lang]) {
      out = entry[lang];
    }
  }
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), String(v));
    });
  }
  return out;
}

export function useAppText() {
  const { i18n, t } = useTranslation();
  const lang = resolveAppLang(i18n.resolvedLanguage || i18n.language);

  const L = (enText: string, vars?: Record<string, string | number>): string => {
    return translatePhrase(enText, lang, vars);
  };

  return { L, lang, t, i18n };
}
