import {Globe} from 'lucide-react';
import {UI_COPY} from '../data/siteContent';
import {Language, PageRoute} from '../types/content';

interface UtilityBarProps {
  currentRoute: PageRoute;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: PageRoute) => void;
}

export function UtilityBar({
  currentRoute,
  language,
  onLanguageChange,
  onNavigate,
}: UtilityBarProps) {
  const copy = UI_COPY[language];
  const currentMeta = copy.pageLabels[currentRoute];

  return (
    <div className="bg-sky-50/70 border-b border-sky-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 min-w-0">
          {currentRoute !== 'home' ? (
            <>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="font-medium text-sky-700 hover:text-sky-900 transition-colors whitespace-nowrap cursor-pointer"
              >
                {language === 'en' ? 'Home' : 'হোম'}
              </button>
              <span aria-hidden="true" className="text-slate-400">
                /
              </span>
              <span className="font-semibold text-slate-800 truncate">
                {currentMeta.title}
              </span>
            </>
          ) : (
            <span className="truncate text-slate-600">
              {currentMeta.subtitle}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Globe className="w-4 h-4 text-sky-700" aria-hidden="true" />
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 bg-white rounded-lg border border-sky-200"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              aria-pressed={language === 'bn'}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'bn'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
