export type Language = 'en' | 'bn';

export type PageRoute =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'blog'
  | 'youtube'
  | 'social'
  | 'contact';

export interface BilingualText {
  en: string;
  bn: string;
}

export interface StatMetric {
  id: string;
  value: string;
  label: BilingualText;
  detail: BilingualText;
}

export type PortfolioCategory =
  | 'all'
  | 'tech-tutorials'
  | 'mobile-banking'
  | 'content-creation'
  | 'blogging';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: BilingualText;
  year: string;
  format: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  description: BilingualText;
  deliverables: {
    en: string[];
    bn: string[];
  };
  impact: BilingualText;
  image: string;
  imageAlt: BilingualText;
  externalUrl?: string;
}

export type BlogCategory =
  | 'all'
  | 'mobile-banking'
  | 'tech-tutorials'
  | 'content-creation'
  | 'blogging';

export interface BlogPost {
  id: string;
  slug: string;
  category: Exclude<BlogCategory, 'all'>;
  categoryLabel: BilingualText;
  publishedAt: BilingualText;
  readTime: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  content: {
    en: string[];
    bn: string[];
  };
  keyTakeaways: {
    en: string[];
    bn: string[];
  };
  image: string;
  imageAlt: BilingualText;
}

export type VideoCategory =
  | 'all'
  | 'mobile-banking'
  | 'tech-tutorials'
  | 'creator-workflow';

export interface YouTubeVideo {
  id: string;
  youtubeId: string;
  category: Exclude<VideoCategory, 'all'>;
  categoryLabel: BilingualText;
  duration: string;
  publishedAt: BilingualText;
  viewsLabel: BilingualText;
  title: BilingualText;
  description: BilingualText;
  thumbnail: string;
  thumbnailAlt: BilingualText;
}

export interface SocialChannel {
  id: string;
  platform: 'YouTube' | 'Facebook' | 'Instagram' | 'LinkedIn' | 'X' | 'Telegram';
  handle: string;
  url: string;
  audienceCount: string;
  audienceLabel: BilingualText;
  focus: BilingualText;
  ctaLabel: BilingualText;
}

export interface TimelineMilestone {
  year: string;
  title: BilingualText;
  description: BilingualText;
}

export interface ExpertisePillar {
  id: string;
  index: string;
  title: BilingualText;
  description: BilingualText;
  highlights: {
    en: string[];
    bn: string[];
  };
}
