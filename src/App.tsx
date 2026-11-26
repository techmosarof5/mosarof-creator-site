import {useEffect, useState} from 'react';
import {BlogModal} from './components/BlogModal';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {PortfolioModal} from './components/PortfolioModal';
import {UtilityBar} from './components/UtilityBar';
import {AboutPage} from './components/pages/AboutPage';
import {BlogPage} from './components/pages/BlogPage';
import {ContactPage} from './components/pages/ContactPage';
import {HomePage} from './components/pages/HomePage';
import {PortfolioPage} from './components/pages/PortfolioPage';
import {SocialPage} from './components/pages/SocialPage';
import {YouTubePage} from './components/pages/YouTubePage';
import {SITE_CONFIG, UI_COPY} from './data/siteContent';
import {BlogPost, Language, PageRoute, PortfolioItem} from './types/content';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'portfolio',
  'blog',
  'youtube',
  'social',
  'contact',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [language, setLanguage] = useState<Language>('en');
  const [selectedPortfolio, setSelectedPortfolio] =
    useState<PortfolioItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_ROUTES.includes(hash)) {
        setRoute(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'bn' ? 'bn' : 'en';
    const pageTitle = UI_COPY[language].pageLabels[route].title;
    document.title =
      route === 'home'
        ? `${SITE_CONFIG.brandName} – ${SITE_CONFIG.ownerName[language]}`
        : `${pageTitle} | ${SITE_CONFIG.brandName}`;
  }, [route, language]);

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.history.replaceState(null, '', `#${nextRoute}`);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        currentRoute={route}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        <UtilityBar
          currentRoute={route}
          language={language}
          onLanguageChange={setLanguage}
          onNavigate={handleNavigate}
        />

        {route === 'home' && (
          <HomePage
            language={language}
            onNavigate={handleNavigate}
            onSelectPortfolio={setSelectedPortfolio}
            onSelectBlog={setSelectedBlog}
          />
        )}
        {route === 'about' && (
          <AboutPage language={language} onNavigate={handleNavigate} />
        )}
        {route === 'portfolio' && (
          <PortfolioPage
            language={language}
            onSelectPortfolio={setSelectedPortfolio}
          />
        )}
        {route === 'blog' && (
          <BlogPage language={language} onSelectBlog={setSelectedBlog} />
        )}
        {route === 'youtube' && <YouTubePage language={language} />}
        {route === 'social' && <SocialPage language={language} />}
        {route === 'contact' && <ContactPage language={language} />}
      </main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={handleNavigate}
      />

      <PortfolioModal
        item={selectedPortfolio}
        language={language}
        onClose={() => setSelectedPortfolio(null)}
      />

      <BlogModal
        post={selectedBlog}
        language={language}
        onClose={() => setSelectedBlog(null)}
      />
    </div>
  );
}
