import {useMemo, useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {BLOG_POSTS, UI_COPY} from '../../data/siteContent';
import {BlogCategory, BlogPost, Language} from '../../types/content';
import {ResilientImage} from '../ResilientImage';

interface BlogPageProps {
  language: Language;
  onSelectBlog: (post: BlogPost) => void;
}

export function BlogPage({language, onSelectBlog}: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const copy = UI_COPY[language];
  const pageMeta = copy.pageLabels.blog;

  const categories: Array<{id: BlogCategory; label: string}> = [
    {id: 'all', label: copy.filters.all},
    {id: 'mobile-banking', label: copy.filters.mobileBanking},
    {id: 'tech-tutorials', label: copy.filters.techTutorials},
    {id: 'content-creation', label: copy.filters.contentCreation},
    {id: 'blogging', label: copy.filters.blogging},
  ];

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        activeCategory === 'all' || post.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const hay = [
        post.title.en,
        post.title.bn,
        post.excerpt.en,
        post.excerpt.bn,
        post.categoryLabel.en,
        post.categoryLabel.bn,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(query);
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <header className="space-y-3 border-b border-slate-100 pb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          {pageMeta.title}
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">{pageMeta.subtitle}</p>
      </header>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter blog categories"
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

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-sky-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Blog Articles List */}
      {filteredPosts.length === 0 ? (
        <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-10 text-center space-y-4">
          <p className="text-sm sm:text-base text-slate-600">{copy.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-sm font-semibold text-sky-800 bg-white border border-sky-200 hover:border-sky-400 rounded-lg cursor-pointer"
          >
            {language === 'en' ? 'Reset Filters' : 'ফিল্টার রিসেট করুন'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredPosts.map((post) => (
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

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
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

                  <h2 className="text-xl font-bold text-slate-900 leading-snug">
                    {post.title[language]}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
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
      )}
    </div>
  );
}
