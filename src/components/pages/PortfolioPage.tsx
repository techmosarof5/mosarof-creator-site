import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {PORTFOLIO_ITEMS, UI_COPY} from '../../data/siteContent';
import {Language, PortfolioCategory, PortfolioItem} from '../../types/content';
import {ResilientImage} from '../ResilientImage';

interface PortfolioPageProps {
  language: Language;
  onSelectPortfolio: (item: PortfolioItem) => void;
}

export function PortfolioPage({
  language,
  onSelectPortfolio,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const copy = UI_COPY[language];
  const pageMeta = copy.pageLabels.portfolio;

  const categories: Array<{id: PortfolioCategory; label: string}> = [
    {id: 'all', label: copy.filters.all},
    {id: 'mobile-banking', label: copy.filters.mobileBanking},
    {id: 'tech-tutorials', label: copy.filters.techTutorials},
    {id: 'content-creation', label: copy.filters.contentCreation},
    {id: 'blogging', label: copy.filters.blogging},
  ];

  const filteredItems =
    activeCategory === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <header className="space-y-3 border-b border-slate-100 pb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          {pageMeta.title}
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">{pageMeta.subtitle}</p>
      </header>

      {/* Interactive Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter portfolio projects"
        className="flex flex-wrap items-center gap-1.5 p-1.5 bg-sky-50/80 border border-sky-100 rounded-xl w-fit max-w-full"
      >
        {categories.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-sky-800 font-semibold shadow-xs border border-sky-100'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPortfolio(item)}
            className="group text-left bg-white border border-sky-100 hover:border-sky-300 rounded-2xl overflow-hidden transition-colors duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <div className="aspect-4/3 w-full overflow-hidden bg-sky-50">
              <ResilientImage
                src={item.image}
                alt={item.imageAlt[language]}
                fallbackTitle={item.title[language]}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-sky-700">
                    {item.categoryLabel[language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.format[language]}</span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 group-hover:text-sky-800 transition-colors">
                  {item.title[language]}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.summary[language]}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500 truncate">
                  {item.impact[language]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                  <span>{language === 'en' ? 'Open Details' : 'বিস্তারিত'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
