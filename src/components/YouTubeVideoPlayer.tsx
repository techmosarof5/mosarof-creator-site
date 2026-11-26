import {useEffect, useState} from 'react';
import {ExternalLink, Play} from 'lucide-react';
import {SITE_CONFIG, UI_COPY} from '../data/siteContent';
import {Language, YouTubeVideo} from '../types/content';
import {ResilientImage} from './ResilientImage';

interface YouTubeVideoPlayerProps {
  video: YouTubeVideo;
  language: Language;
  autoPlayOnSelect?: boolean;
}

export function YouTubeVideoPlayer({
  video,
  language,
  autoPlayOnSelect = false,
}: YouTubeVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const copy = UI_COPY[language];

  useEffect(() => {
    setIsPlaying(autoPlayOnSelect);
  }, [video.id, autoPlayOnSelect]);

  return (
    <div className="bg-white rounded-2xl border border-sky-100 overflow-hidden">
      <div className="aspect-video w-full bg-slate-900 relative">
        {isPlaying ? (
          <iframe
            key={video.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title[language]}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`${copy.playVideo}: ${video.title[language]}`}
            className="group relative w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            <ResilientImage
              src={video.thumbnail}
              alt={video.thumbnailAlt[language]}
              fallbackTitle={video.title[language]}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-600 group-hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4 text-white">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs text-sky-200 font-medium">
                  <span>{video.categoryLabel[language]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{video.duration}</span>
                </div>
                <p className="text-base sm:text-xl font-bold leading-snug line-clamp-2">
                  {video.title[language]}
                </p>
              </div>
            </div>
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-sky-50/40 border-t border-sky-100">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-sky-700">
              {video.categoryLabel[language]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{video.publishedAt[language]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{video.viewsLabel[language]}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            {video.title[language]}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            {video.description[language]}
          </p>
        </div>

        <a
          href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-sky-800 bg-white border border-sky-200 hover:border-sky-400 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <span>{copy.openOnYoutube}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {!isPlaying && (
        <div className="px-5 sm:px-6 py-2.5 bg-white border-t border-sky-50 flex items-center justify-between text-xs text-slate-500">
          <span>
            {language === 'en'
              ? `Creator Channel: ${SITE_CONFIG.brandName}`
              : `ক্রিয়েটর চ্যানেল: ${SITE_CONFIG.brandName}`}
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
          >
            {copy.playVideo}
          </button>
        </div>
      )}
    </div>
  );
}
