import {NAV_ITEMS, SITE_CONFIG, SOCIAL_CHANNELS, UI_COPY} from '../data/siteContent';
import {Language, PageRoute} from '../types/content';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({
  language,
  onLanguageChange,
  onNavigate,
}: FooterProps) {
  const copy = UI_COPY[language];

  return (
    <footer className="bg-sky-50/50 border-t border-sky-100 text-slate-700">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block text-xl font-bold tracking-tight text-slate-900"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              {copy.footerTagline}
            </p>
            <div className="pt-1 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white text-slate-600 border-sky-200 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                className={`px-3 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  language === 'bn'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-600 border-sky-200 hover:text-slate-900'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              {copy.footerPagesHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a
                    href={`#${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-slate-600 hover:text-sky-700 transition-colors"
                  >
                    {item.label[language]}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-slate-600 hover:text-sky-700 transition-colors"
                >
                  {copy.contactCta}
                </a>
              </li>
            </ul>
          </div>

          {/* Focus Areas */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              {copy.footerTopicsHeading}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {copy.footerTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>

          {/* Social & Email */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              {copy.footerConnectHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {SOCIAL_CHANNELS.slice(0, 4).map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-emerald-700 transition-colors"
                  >
                    {channel.platform}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sky-700 hover:text-sky-900 font-medium break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-sky-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{copy.footerCopyright}</p>
          <p>{SITE_CONFIG.location[language]}</p>
        </div>
      </div>
    </footer>
  );
}
