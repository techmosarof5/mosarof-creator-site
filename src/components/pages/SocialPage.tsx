import {useState} from 'react';
import {Check, Copy, ExternalLink} from 'lucide-react';
import {SITE_CONFIG, SOCIAL_CHANNELS, UI_COPY} from '../../data/siteContent';
import {Language} from '../../types/content';

interface SocialPageProps {
  language: Language;
}

export function SocialPage({language}: SocialPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copy = UI_COPY[language];
  const pageMeta = copy.pageLabels.social;

  const handleCopyHandle = (id: string, handle: string) => {
    navigator.clipboard?.writeText(handle).catch(() => {});
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <header className="space-y-3 border-b border-slate-100 pb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          {pageMeta.title}
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">{pageMeta.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SOCIAL_CHANNELS.map((channel) => {
          const isCopied = copiedId === channel.id;
          return (
            <div
              key={channel.id}
              className="bg-white border border-sky-100 hover:border-sky-300 rounded-2xl p-6 flex flex-col justify-between space-y-6 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-xl font-bold text-slate-900">
                    {channel.platform}
                  </h2>
                  <span className="text-sm font-bold text-emerald-700 tabular-nums">
                    {channel.audienceCount}{' '}
                    <span className="font-normal text-slate-500 text-xs">
                      {channel.audienceLabel[language]}
                    </span>
                  </span>
                </div>

                <p className="text-xs font-mono-tabular text-sky-700">
                  {channel.handle}
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {channel.focus[language]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyHandle(channel.id, channel.handle)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-sky-700" />
                      <span>{copy.copyHandle}</span>
                    </>
                  )}
                </button>

                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{channel.ctaLabel[language]}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Community Verification Note */}
      <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900">
            {language === 'en'
              ? 'Official Verification Notice'
              : 'অফিশিয়াল চ্যানেল যাচাই বার্তা'}
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            {language === 'en'
              ? `All official announcements and partnerships are coordinated solely through ${SITE_CONFIG.email} and the verified handles listed above.`
              : `যেকোনো অফিশিয়াল ঘোষণা এবং কোলাবরেশন শুধুমাত্র ${SITE_CONFIG.email} এবং উপরে উল্লিখিত অফিশিয়াল হ্যান্ডেলগুলোর মাধ্যমে পরিচালিত হয়।`}
          </p>
        </div>
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="text-sm font-semibold text-sky-800 hover:text-sky-950 underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.email}
        </a>
      </div>
    </div>
  );
}
