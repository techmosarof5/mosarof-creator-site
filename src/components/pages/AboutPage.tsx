import {ArrowRight, Check} from 'lucide-react';
import {
  EXPERTISE_PILLARS,
  IMAGES,
  SITE_CONFIG,
  TIMELINE_MILESTONES,
  UI_COPY,
} from '../../data/siteContent';
import {Language, PageRoute} from '../../types/content';
import {ResilientImage} from '../ResilientImage';

interface AboutPageProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({language, onNavigate}: AboutPageProps) {
  const copy = UI_COPY[language];
  const pageMeta = copy.pageLabels.about;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-20">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-5">
          <div className="h-full aspect-square lg:aspect-auto lg:min-h-[340px] rounded-2xl overflow-hidden border border-sky-100 bg-sky-50">
            <ResilientImage
              src={IMAGES.portrait}
              alt={SITE_CONFIG.ownerName[language]}
              fallbackTitle={SITE_CONFIG.ownerName[language]}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <p className="text-sm font-semibold text-sky-700">
            {pageMeta.title} · {SITE_CONFIG.location[language]}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            {copy.aboutBioTitle}
          </h1>
          <div className="space-y-4 text-base text-slate-600 leading-relaxed">
            {copy.aboutBioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer"
            >
              <span>{copy.heroPrimaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-sky-800 bg-sky-50 border border-sky-200 hover:border-sky-400 rounded-lg transition-colors cursor-pointer"
            >
              <span>{copy.contactCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Four Core Expertise Pillars */}
      <section className="space-y-8">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {copy.pillarsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERTISE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <h3 className="text-xl font-bold text-slate-900">
                {pillar.index}. {pillar.title[language]}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {pillar.description[language]}
              </p>
              <ul className="pt-2 space-y-2 border-t border-slate-100">
                {pillar.highlights[language].map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <Check
                      className="w-4 h-4 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Journey Timeline & Creator Stack */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {copy.timelineTitle}
          </h2>
          <div className="divide-y divide-sky-100 border border-sky-100 rounded-2xl bg-white">
            {TIMELINE_MILESTONES.map((step) => (
              <div
                key={step.year}
                className="p-5 sm:p-6 flex flex-col sm:flex-row gap-3 sm:gap-6"
              >
                <span className="text-base font-bold text-sky-700 font-mono-tabular shrink-0 sm:w-16">
                  {step.year}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    {step.title[language]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {copy.gearTitle}
          </h2>
          <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-6 space-y-5">
            {copy.gearItems.map((gear) => (
              <div
                key={gear.label}
                className="pb-4 last:pb-0 border-b last:border-b-0 border-sky-100 space-y-1"
              >
                <p className="text-xs font-semibold text-emerald-700">
                  {gear.label}
                </p>
                <p className="text-sm font-medium text-slate-800">
                  {gear.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
