import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
    document.documentElement.lang = e.target.value;
  };

  return (
    <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold shadow-sm">
      <Globe className="w-4 h-4 text-gray-500" />
      <select 
        value={i18n.resolvedLanguage || 'en'}
        onChange={changeLanguage}
        className="bg-transparent outline-none border-none cursor-pointer font-bold text-gray-700"
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी (Hindi)</option>
        <option value="mr">मराठी (Marathi)</option>
        <option value="gu">ગુજરાતી (Gujarati) - Phase 2</option>
        <option value="pa">ਪੰਜਾਬੀ (Punjabi) - Phase 2</option>
        <option value="bn">বাংলা (Bengali) - Phase 2</option>
        <option value="ta">தமிழ் (Tamil) - Phase 2</option>
        <option value="te">తెలుగు (Telugu) - Phase 2</option>
        <option value="kn">ಕನ್ನಡ (Kannada) - Phase 2</option>
        <option value="ml">മലയാളം (Malayalam) - Phase 2</option>
        <option value="or">ଓଡ଼ିଆ (Odia) - Phase 2</option>
        <option value="as">অসমীয়া (Assamese) - Phase 2</option>
      </select>
    </div>
  );
};
