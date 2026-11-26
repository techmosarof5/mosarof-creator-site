import {useEffect} from 'react';
import {Check, X} from 'lucide-react';
import {UI_COPY} from '../data/siteContent';
import {Language, PortfolioItem} from '../types/content';
import {ResilientImage} from './ResilientImage';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  language: Language;
  onClose: () => void;
}

export function PortfolioModal({item, language, onClose}: PortfolioModalProps) {
  const copy = UI_COPY[language];

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-sky-100 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeModal}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-slate-800 border border-slate-200 flex items-center justify-center hover:bg-sky-50 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-4/3 w-full overflow-hidden bg-sky-50">
          <ResilientImage
            src={item.image}
            alt={item.imageAlt[language]}
            fallbackTitle={item.title[language]}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-700">
              <span>{item.categoryLabel[language]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{item.year}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500">{item.format[language]}</span>
            </div>

            <h2
              id="portfolio-modal-title"
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
            >
              {item.title[language]}
            </h2>
          </div>

          <p className="text-base text-slate-600 leading-relaxed">
            {item.description[language]}
          </p>

          <div className="pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">
                {copy.deliverablesLabel}
              </h3>
              <ul className="space-y-2">
                {item.deliverables[language].map((deliv) => (
                  <li
                    key={deliv}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <Check
                      className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-sky-50/80 rounded-xl p-4 border border-sky-100">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                {copy.impactLabel}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {item.impact[language]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
