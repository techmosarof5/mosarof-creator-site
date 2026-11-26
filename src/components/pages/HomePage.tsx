import {ArrowRight, ExternalLink} from 'lucide-react';
import {
  BLOG_POSTS,
  HERO_STATS,
  IMAGES,
  PORTFOLIO_ITEMS,
  SITE_CONFIG,
  SOCIAL_CHANNELS,
  UI_COPY,
  YOUTUBE_VIDEOS,
} from '../../data/siteContent';
import {BlogPost, Language, PageRoute, PortfolioItem} from '../../types/content';
import {ResilientImage} from '../ResilientImage';
import {YouTubeVideoPlayer} from '../YouTubeVideoPlayer';

interface HomePageProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
  onSelectPortfolio: (item: PortfolioItem) => void;
  onSelectBlog: (post: BlogPost) => void;
}

export function HomePage({
  language,
  onNavigate,
  onSelectPortfolio,
  onSelectBlog,
}: HomePageProps) {
  const copy = UI_COPY[language];
  const featuredPortfolio = PORTFOLIO_ITEMS.slice(0, 3);
  const latestPosts = BLOG_POSTS.slice(0, 3);
  const spotlightVideo = YOUTUBE_VIDEOS[0];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* 1. Hero Section (Split-Screen + Full-Width Metrics Row Below) */}
      <section className="pt-8 sm:pt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 bg-gradient-to-br from-sky-50/80 via-white to-emerald-50/40 border border-sky-100 rounded-2xl p-6 sm:p-10 lg:p-12">
              <p className="text-sm font-semibold text-sky-700 tracking-normal">
                {copy.heroKicker}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-slate-900 tracking-tight leading-[1.14]">
                {copy.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {copy.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('youtube')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-sky-800 bg-white border border-sky-200 hover:border-sky-400 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.heroSecondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Profile Portrait */}
            <div className="lg:col-span-5 flex flex-col">
              <figure className="relative flex-1 aspect-square sm:aspect-4/3 lg:aspect-auto lg:min-h-[400px] rounded-2xl overflow-hidden border border-sky-100 bg-sky-50">
                <ResilientImage
                  src={IMAGES.portrait}
                  alt={copy.portraitCaption}
                  fallbackTitle={SITE_CONFIG.ownerName[language]}
                  className="w-full h-full object-cover object-top"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent text-white">
                  <p className="text-sm font-semibold">
                    {SITE_CONFIG.ownerName[language]}
                  </p>
                  <p className="text-xs text-sky-100 mt-0.5">
                    {copy.portraitCaption}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Full-Width 4-Column Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border border-sky-100 rounded-2xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-sky-100 overflow-hidden">
            {HERO_STATS.map((stat) => (
              <div key={stat.id} className="p-5 sm:p-6 space-y-1">
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-sky-800">
                  {stat.label[language]}
                </p>
                <p className="text-xs text-slate-500">{stat.detail[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About Preview Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50/60 border border-sky-100 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold text-emerald-700">
              {language === 'en' ? 'About Mosarof Hossain' : 'মোশারফ হোসেন পরিচিতি'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {copy.aboutPreviewTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {copy.aboutPreviewBody}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-sky-200 hover:border-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.aboutPreviewCta}</span>
              <ArrowRight className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Featured Portfolio Cards */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {copy.featuredPortfolioTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              {copy.featuredPortfolioSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.viewAllPortfolio}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPortfolio.map((item) => (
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
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-sky-700">
                      {item.categoryLabel[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-800 transition-colors leading-snug">
                    {item.title[language]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {item.summary[language]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <span>{language === 'en' ? 'View Case Study' : 'বিস্তারিত দেখুন'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Latest Blog Posts */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {copy.latestBlogTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              {copy.latestBlogSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.viewAllBlog}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-sky-100 hover:border-emerald-300 rounded-2xl overflow-hidden transition-colors duration-150 flex flex-col"
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-sky-50">
                <ResilientImage
                  src={post.image}
                  alt={post.imageAlt[language]}
                  fallbackTitle={post.title[language]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-emerald-700">
                      {post.categoryLabel[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime[language]}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {post.title[language]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt[language]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBlog(post)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 self-start cursor-pointer"
                >
                  <span>{copy.readArticle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Embedded YouTube Video Spotlight */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {copy.youtubeSpotlightTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              {copy.youtubeSpotlightSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('youtube')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.viewAllVideos}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <YouTubeVideoPlayer video={spotlightVideo} language={language} />
      </section>

      {/* 6. Social Media & Contact CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {copy.socialBannerTitle}
              </h2>
              <p className="text-sm text-slate-600">{copy.socialBannerSub}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('social')}
              className="text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap cursor-pointer"
            >
              {copy.viewAllSocial}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SOCIAL_CHANNELS.slice(0, 4).map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-sky-50/60 border border-sky-100 hover:border-sky-300 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900">
                    {channel.platform}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{channel.handle}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                    {channel.audienceCount}
                  </span>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-br from-emerald-600 to-sky-700 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold leading-snug">
              {copy.contactBannerTitle}
            </h2>
            <p className="text-sm sm:text-base text-sky-50 leading-relaxed">
              {copy.contactBannerSub}
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-900 bg-white hover:bg-sky-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.contactBannerCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
