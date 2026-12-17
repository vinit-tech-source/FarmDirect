import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();

  const rawLang = (i18n.resolvedLanguage || i18n.language || 'en').toLowerCase();
  const currentLang = rawLang.startsWith('mr') ? 'mr' : rawLang.startsWith('hi') ? 'hi' : 'en';

  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLang = e.target.value;
    i18n.changeLanguage(nextLang);
    try {
      localStorage.setItem('i18nextLng', nextLang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = nextLang;
  };

  return (
    <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold shadow-sm">
      <Globe className="w-4 h-4 text-gray-500 shrink-0" />
      <select
        value={currentLang}
        onChange={changeLanguage}
        aria-label="Select Language"
        className="bg-transparent outline-none border-none cursor-pointer font-bold text-gray-700"
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी (Hindi)</option>
        <option value="mr">मराठी (Marathi)</option>
      </select>
    </div>
  );
};
