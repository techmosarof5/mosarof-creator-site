import {useRef, useState} from 'react';
import {ExternalLink, Play} from 'lucide-react';
import {SITE_CONFIG, UI_COPY, YOUTUBE_VIDEOS} from '../../data/siteContent';
import {Language, VideoCategory, YouTubeVideo} from '../../types/content';
import {ResilientImage} from '../ResilientImage';
import {YouTubeVideoPlayer} from '../YouTubeVideoPlayer';

interface YouTubePageProps {
  language: Language;
}

export function YouTubePage({language}: YouTubePageProps) {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('all');
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo>(YOUTUBE_VIDEOS[0]);
  const [autoPlaySelected, setAutoPlaySelected] = useState(false);
  const playerStageRef = useRef<HTMLDivElement>(null);

  const copy = UI_COPY[language];
  const pageMeta = copy.pageLabels.youtube;

  const categories: Array<{id: VideoCategory; label: string}> = [
    {id: 'all', label: copy.filters.all},
    {id: 'mobile-banking', label: copy.filters.mobileBanking},
    {id: 'tech-tutorials', label: copy.filters.techTutorials},
    {id: 'creator-workflow', label: copy.filters.creatorWorkflow},
  ];

  const filteredVideos =
    activeCategory === 'all'
      ? YOUTUBE_VIDEOS
      : YOUTUBE_VIDEOS.filter((v) => v.category === activeCategory);

  const handleSelectVideo = (video: YouTubeVideo) => {
    setSelectedVideo(video);
    setAutoPlaySelected(true);
    playerStageRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {pageMeta.title}
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            {pageMeta.subtitle}
          </p>
        </div>

        <a
          href={SITE_CONFIG.youtubeChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>{language === 'en' ? 'Subscribe on YouTube' : 'ইউটিউবে সাবস্ক্রাইব করুন'}</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </header>

      {/* Main Embedded Video Stage */}
      <div ref={playerStageRef} className="scroll-mt-24">
        <YouTubeVideoPlayer
          video={selectedVideo}
          language={language}
          autoPlayOnSelect={autoPlaySelected}
        />
      </div>

      {/* Playlist Category Tabs */}
      <div className="space-y-6">
        <div
          role="tablist"
          aria-label="Filter YouTube tutorials"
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

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredVideos.map((video) => {
            const isCurrent = selectedVideo.id === video.id;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => handleSelectVideo(video)}
                className={`group text-left bg-white rounded-2xl overflow-hidden border transition-colors duration-150 flex flex-col cursor-pointer ${
                  isCurrent
                    ? 'border-emerald-500 ring-1 ring-emerald-500/30'
                    : 'border-sky-100 hover:border-sky-300'
                }`}
              >
                <div className="aspect-video w-full overflow-hidden bg-slate-900 relative">
                  <ResilientImage
                    src={video.thumbnail}
                    alt={video.thumbnailAlt[language]}
                    fallbackTitle={video.title[language]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>
                        {isCurrent
                          ? language === 'en'
                            ? 'Selected in Player'
                            : 'প্লেয়ারে নির্বাচিত'
                          : copy.playVideo}
                      </span>
                    </span>
                    <span className="text-xs font-mono-tabular bg-slate-900/80 px-2 py-0.5 rounded">
                      {video.duration}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-sky-700">
                      {video.categoryLabel[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{video.publishedAt[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{video.viewsLabel[language]}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-sky-800 transition-colors leading-snug">
                    {video.title[language]}
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {video.description[language]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
