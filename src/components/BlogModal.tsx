import {useEffect, useState} from 'react';
import {Check, Copy, X} from 'lucide-react';
import {SITE_CONFIG, UI_COPY} from '../data/siteContent';
import {BlogPost, Language} from '../types/content';
import {ResilientImage} from './ResilientImage';

interface BlogModalProps {
  post: BlogPost | null;
  language: Language;
  onClose: () => void;
}

export function BlogModal({post, language, onClose}: BlogModalProps) {
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY[language];

  useEffect(() => {
    if (!post) return;
    setCopied(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  const handleCopy = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#blog`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-sky-100 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeModal}
          className="sticky top-4 float-right mr-4 mt-4 z-10 w-10 h-10 rounded-full bg-white/95 text-slate-800 border border-slate-200 flex items-center justify-center hover:bg-sky-50 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-16/9 w-full overflow-hidden bg-sky-50">
          <ResilientImage
            src={post.image}
            alt={post.imageAlt[language]}
            fallbackTitle={post.title[language]}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
              <span className="font-semibold text-sky-700">
                {post.categoryLabel[language]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{post.publishedAt[language]}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime[language]}</span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{copy.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-sky-700" />
                  <span>{copy.copyLink}</span>
                </>
              )}
            </button>
          </div>

          <h2
            id="blog-modal-title"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug"
          >
            {post.title[language]}
          </h2>

          <p className="text-sm text-slate-500">
            {language === 'en' ? 'Written by' : 'লিখেছেন'}{' '}
            <span className="font-semibold text-slate-800">
              {SITE_CONFIG.ownerName[language]}
            </span>
          </p>

          <div className="pt-4 border-t border-slate-100 space-y-4 text-base text-slate-700 leading-relaxed">
            {post.content[language].map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-5 sm:p-6">
            <h3 className="text-sm font-bold text-emerald-900 mb-3">
              {copy.keyTakeawaysLabel}
            </h3>
            <ul className="space-y-2">
              {post.keyTakeaways[language].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-emerald-950"
                >
                  <Check
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
