import {
  BlogPost,
  ExpertisePillar,
  Language,
  PageRoute,
  PortfolioItem,
  SocialChannel,
  StatMetric,
  TimelineMilestone,
  YouTubeVideo,
} from '../types/content';

/**
 * ============================================================================
 * MOSAROF CREATOR BD — EASY-TO-MANAGE CONTENT REPOSITORY
 * (সহজে পরিবর্তনযোগ্য ওয়েবসাইট কনটেন্ট ফাইল)
 * ============================================================================
 * Owner: Mosarof Hossain
 *
 * মোবাইল বা কম্পিউটার থেকে সহজেই যা পরিবর্তন করতে পারবেন:
 * 1. ওয়েবসাইটের নাম / ইমেইল / YouTube চ্যানেল লিংক: নিচের `SITE_CONFIG` অংশ বদলান।
 * 2. ওয়েবসাইটের সব ছবি: `src/assets/images/` ফোল্ডারে ছবি রেখে `IMAGES` অংশে পথ দিন।
 * 3. নতুন YouTube ভিডিও যোগ করতে: `YOUTUBE_VIDEOS` লিস্টের ভেতর একটি ব্লক কপি-পেস্ট করে `youtubeId` বদলান।
 * 4. নতুন সোশ্যাল মিডিয়া লিংক যোগ করতে: `SOCIAL_CHANNELS` লিস্টে নতুন ব্লক যোগ করুন বা `url` বদলান।
 * 5. পোর্টফোলিও ও ব্লগ পোস্ট: `PORTFOLIO_ITEMS` ও `BLOG_POSTS` অংশে নতুন লেখা যোগ করুন।
 * ============================================================================
 */

export const IMAGES = {
  portrait: '/assets/aistudio/file_00000000df588210b976f70d816f53fe_92dbceab.png',
  mobileBanking: '/src/assets/images/portfolio_mobile_banking_1795695474428.jpg',
  techTutorials: '/src/assets/images/portfolio_tech_tutorials_1795695475032.jpg',
  digitalSafety: '/src/assets/images/blog_digital_safety_1795695475625.jpg',
  youtubeStudio: '/src/assets/images/youtube_studio_desk_1795695491640.jpg',
} as const;

export const SITE_CONFIG = {
  brandName: 'Mosarof Creator BD',
  ownerName: {
    en: 'Mosarof Hossain',
    bn: 'মোশারফ হোসেন',
  },
  email: 'techmosarof5@gmail.com',
  location: {
    en: 'Dhaka, Bangladesh',
    bn: 'ঢাকা, বাংলাদেশ',
  },
  responseTime: {
    en: 'Within 24 hours',
    bn: '২৪ ঘণ্টার মধ্যে',
  },
  // আপনার মূল YouTube চ্যানেলের লিংক এখানে পরিবর্তন করতে পারবেন:
  youtubeChannelUrl: 'https://www.youtube.com/@MosarofCreatorBD',
};

export const NAV_ITEMS: Array<{
  route: PageRoute;
  label: {en: string; bn: string};
}> = [
  {route: 'home', label: {en: 'Home', bn: 'হোম'}},
  {route: 'about', label: {en: 'About Me', bn: 'আমার সম্পর্কে'}},
  {route: 'portfolio', label: {en: 'Portfolio', bn: 'পোর্টফোলিও'}},
  {route: 'blog', label: {en: 'Blog', bn: 'ব্লগ'}},
  {route: 'youtube', label: {en: 'YouTube', bn: 'ইউটিউব'}},
  {route: 'social', label: {en: 'Social', bn: 'সোশ্যাল'}},
];

export const HERO_STATS: StatMetric[] = [
  {
    id: 'tutorials',
    value: '65+',
    label: {en: 'Step-by-Step Tutorials', bn: 'ধাপে ধাপে টিউটোরিয়াল'},
    detail: {en: 'Practical tech & app guides', bn: 'বাস্তবধর্মী টেক ও অ্যাপ গাইড'},
  },
  {
    id: 'banking-guides',
    value: '30+',
    label: {en: 'Mobile Banking Guides', bn: 'মোবাইল ব্যাংকিং গাইড'},
    detail: {en: 'Safety, PIN & fraud awareness', bn: 'নিরাপত্তা, পিন ও প্রতারণা সচেতনতা'},
  },
  {
    id: 'articles',
    value: '45+',
    label: {en: 'Published Blog Posts', bn: 'প্রকাশিত ব্লগ আর্টিকেল'},
    detail: {en: 'Bilingual Bangla & English', bn: 'বাংলা ও ইংরেজি ভাষায়'},
  },
  {
    id: 'reach',
    value: '140K+',
    label: {en: 'Monthly Community Reach', bn: 'মাসিক দর্শক ও পাঠক'},
    detail: {en: 'Across YouTube, blog & social', bn: 'ইউটিউব, ব্লগ ও সোশ্যাল জুড়ে'},
  },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'tech-tutorials',
    index: '01',
    title: {
      en: 'Technology Tutorials',
      bn: 'প্রযুক্তি টিউটোরিয়াল',
    },
    description: {
      en: 'Clear, jargon-free walkthroughs covering Android productivity, cloud backups, Google Workspace tools, and everyday digital troubleshooting.',
      bn: 'অ্যান্ড্রয়েড প্রোডাক্টিভিটি, ক্লাউড ব্যাকআপ, গুগল ওয়ার্কস্পেস টুলস এবং দৈনন্দিন ডিজিটাল সমস্যার সহজ ও প্রাঞ্জল সমাধান।',
    },
    highlights: {
      en: ['App security checklists', 'Smart storage & backup workflows', 'Beginner-friendly software guides'],
      bn: ['অ্যাপ নিরাপত্তা চেকলিস্ট', 'স্মার্ট স্টোরেজ ও ব্যাকআপ গাইড', 'সহজবোধ্য সফটওয়্যার টিউটোরিয়াল'],
    },
  },
  {
    id: 'mobile-banking',
    index: '02',
    title: {
      en: 'Mobile Banking Education',
      bn: 'মোবাইল ব্যাংকিং শিক্ষা',
    },
    description: {
      en: 'Practical digital financial literacy helping everyday users send money safely, spot phishing scams, manage merchant payments, and protect OTPs.',
      bn: 'নিরাপদে লেনদেন, ভুয়া কল বা ফিশিং লিংক শনাক্ত করা, মার্চেন্ট পেমেন্ট এবং ওটিপি সুরক্ষায় সাধারণ মানুষকে সচেতন করা।',
    },
    highlights: {
      en: ['PIN & OTP hygiene', 'Scam & fraud pattern breakdowns', 'Charge & limit calculators'],
      bn: ['পিন ও ওটিপি সুরক্ষা নিয়ম', 'প্রতারণা ও স্ক্যাম শনাক্তকরণ', 'লেনদেনের লিমিট ও চার্জ গাইড'],
    },
  },
  {
    id: 'content-creation',
    index: '03',
    title: {
      en: 'Digital Content Creation',
      bn: 'ডিজিটাল কনটেন্ট ক্রিয়েশন',
    },
    description: {
      en: 'End-to-end video production, screen-capture storytelling, clean audio engineering, and visual educational graphics built for clarity.',
      bn: 'স্ক্রিপ্ট লেখা থেকে শুরু করে স্ক্রিন-রেকর্ডিং টিউটোরিয়াল, স্পষ্ট ভয়েসওভার এবং পরিচ্ছন্ন ভিজ্যুয়াল কনটেন্ট তৈরি।',
    },
    highlights: {
      en: ['YouTube script structuring', 'Studio lighting & crisp audio', 'Educational thumbnail systems'],
      bn: ['ইউটিউব স্ক্রিপ্ট কাঠামো', 'স্বচ্ছ অডিও ও লাইটিং সেটআপ', 'আকর্ষণীয় থাম্বনেইল ডিজাইন'],
    },
  },
  {
    id: 'blogging',
    index: '04',
    title: {
      en: 'Blogging & Editorial Writing',
      bn: 'ব্লগিং ও টেক রাইটিং',
    },
    description: {
      en: 'Search-friendly, evergreen Bangla and English articles structured for fast reading, real-world accuracy, and long-term reader trust.',
      bn: 'এসইও-বান্ধব ও তথ্যসমৃদ্ধ বাংলা ও ইংরেজি ব্লগ আর্টিকেল, যা পাঠকদের দ্রুত ও নির্ভুল তথ্য পেতে সাহায্য করে।',
    },
    highlights: {
      en: ['Bilingual SEO architecture', 'Verified step-by-step manuals', 'Reader-first editorial clarity'],
      bn: ['বাংলা-ইংরেজি এসইও কাঠামো', 'যাচাইকৃত ধাপে ধাপে গাইডলাইন', 'পাঠক-বান্ধব পরিচ্ছন্ন উপস্থাপনা'],
    },
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2022',
    title: {
      en: 'Started Tech Blogging & Community Q&A',
      bn: 'টেক ব্লগিং ও কমিউনিটি প্রশ্নোত্তর শুরু',
    },
    description: {
      en: 'Began writing simple troubleshooting guides in Bengali for friends and local smartphone users navigating digital tools.',
      bn: 'দৈনন্দিন স্মার্টফোন ও ডিজিটাল সমস্যার সহজ বাংলা সমাধান লিখে ব্লগিং যাত্রার সূচনা।',
    },
  },
  {
    year: '2023',
    title: {
      en: 'Launched Mobile Banking Safety Series',
      bn: 'মোবাইল ব্যাংকিং নিরাপত্তা সিরিজ প্রকাশ',
    },
    description: {
      en: 'Published an awareness series explaining OTP security, fake customer-care calls, and safe merchant payments across mobile financial services.',
      bn: 'ওটিপি সুরক্ষা, ভুয়া কাস্টমার কেয়ার কল এবং নিরাপদ ডিজিটাল পেমেন্ট নিয়ে ধারাবাহিক সচেতনতামূলক গাইড তৈরি।',
    },
  },
  {
    year: '2024',
    title: {
      en: 'Expanded to YouTube Video Tutorials',
      bn: 'ইউটিউব ভিডিও টিউটোরিয়াল প্ল্যাটফর্মে বিস্তার',
    },
    description: {
      en: 'Set up a dedicated home recording desk to produce screen-recorded tutorials, app walkthroughs, and creator workflow breakdowns.',
      bn: 'নিজস্ব স্টুডিও সেটআপের মাধ্যমে স্ক্রিন-রেকর্ডেড টেক টিউটোরিয়াল ও ক্রিয়েটর ওয়ার্কফ্লো ভিডিও প্রকাশ শুরু।',
    },
  },
  {
    year: '2026',
    title: {
      en: 'Mosarof Creator BD',
      bn: 'মোশারফ ক্রিয়েটর বিডি (Mosarof Creator BD)',
    },
    description: {
      en: 'Unified YouTube channel hub, bilingual knowledge base, portfolio, and collaboration portal under one cohesive creator platform.',
      bn: 'ইউটিউব চ্যানেল পরিচিতি, পোর্টফোলিও, দ্বিভাষিক টেক ব্লগ এবং কোলাবরেশন প্ল্যাটফর্ম হিসেবে মোশারফ ক্রিয়েটর বিডি-র আত্মপ্রকাশ।',
    },
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'mfs-safety-playbook',
    category: 'mobile-banking',
    categoryLabel: {en: 'Mobile Banking', bn: 'মোবাইল ব্যাংকিং'},
    year: '2026',
    format: {en: 'Bilingual Playbook & Visual Series', bn: 'দ্বিভাষিক গাইডবুক ও ভিজ্যুয়াল সিরিজ'},
    title: {
      en: 'Safe Mobile Banking Field Guide',
      bn: 'নিরাপদ মোবাইল ব্যাংকিং পূর্ণাঙ্গ গাইড',
    },
    summary: {
      en: 'A 12-part illustrated curriculum covering PIN hygiene, USSD vs. app safety, and real scam-call prevention.',
      bn: 'পিন সুরক্ষা, অ্যাপ বনাম ইউএসএসডি নিরাপত্তা এবং ভুয়া কল প্রতিরোধে ১২ পর্বের সচিত্র শিক্ষামূলক সিরিজ।',
    },
    description: {
      en: 'Designed for first-time mobile financial service users and small business owners, this comprehensive educational series breaks down complex security rules into memorable everyday habits—covering PIN secrecy, verifying merchant QR codes, handling wrong-number transfers calmly, and securing SIM cards with a PIN lock.',
      bn: 'নতুন মোবাইল ব্যাংকিং ব্যবহারকারী এবং ক্ষুদ্র ব্যবসায়ীদের জন্য তৈরি এই সিরিজে জটিল নিরাপত্তার বিষয়গুলো সহজ অভ্যাসে রূপান্তর করা হয়েছে। পিন গোপন রাখা, মার্চেন্ট কিউআর কোড যাচাই, ভুল নম্বরে টাকা গেলে করণীয় এবং সিম লক করার নিয়ম এখানে ধাপে ধাপে দেখানো হয়েছে।',
    },
    deliverables: {
      en: [
        '12 Bilingual Infographic Carousels',
        '6 Short-Form Video Explainers',
        'Downloadable Safety Checklist',
      ],
      bn: [
        '১২টি দ্বিভাষিক ইনফোগ্রাফিক গাইড',
        '৬টি শর্ট-ফর্ম ভিডিও টিউটোরিয়াল',
        'সহজ নিরাপত্তা চেকলিস্ট',
      ],
    },
    impact: {
      en: 'Shared by 18,000+ readers across Facebook and YouTube communities.',
      bn: 'ফেসবুক ও ইউটিউব কমিউনিটিতে ১৮,০০০+ পাঠকের কাছে পৌঁছেছে।',
    },
    image: IMAGES.mobileBanking,
    imageAlt: {
      en: 'Smartphone displaying clean mobile banking analytics on a white study desk',
      bn: 'সাদা ডেস্কে মোবাইল ব্যাংকিং বিশ্লেষণসহ স্মার্টফোন',
    },
  },
  {
    id: 'android-essential-series',
    category: 'tech-tutorials',
    categoryLabel: {en: 'Tech Tutorials', bn: 'টেক টিউটোরিয়াল'},
    year: '2025',
    format: {en: 'Video & Written Tutorial Series', bn: 'ভিডিও ও লিখিত টিউটোরিয়াল সিরিজ'},
    title: {
      en: 'Smart Smartphone & Cloud Hygiene',
      bn: 'স্মার্টফোন ও ক্লাউড ব্যাকআপ মাস্টারক্লাস',
    },
    summary: {
      en: 'Practical walkthroughs on two-factor authentication, automated photo backups, and decluttering storage without losing data.',
      bn: 'টু-ফ্যাক্টর অথেনটিকেশন, অটোমেটিক ফটো ব্যাকআপ এবং ডেটা না হারিয়ে স্টোরেজ খালি রাখার বাস্তব টিউটোরিয়াল।',
    },
    description: {
      en: 'Many everyday users lose years of photos or struggle with hacked social accounts due to missing backup and recovery steps. This tutorial project pairs step-by-step screenshots with clear Bengali and English narration so anyone can configure Google Account recovery, authenticator apps, and automatic Drive sync in under 15 minutes.',
      bn: 'সঠিক ব্যাকআপ ও রিকভারি সেটিংস না থাকায় অনেকেই গুরুত্বপূর্ণ ছবি হারান বা অ্যাকাউন্ট ঝুঁকিতে ফেলেন। এই প্রজেক্টে স্ক্রিনশট ও বাংলা-ইংরেজি ভিডিও নির্দেশনার মাধ্যমে ১৫ মিনিটের মধ্যে গুগল অ্যাকাউন্ট রিকভারি ও ক্লাউড সিঙ্ক সেটআপ শেখানো হয়েছে।',
    },
    deliverables: {
      en: [
        '8 Full-Length YouTube Walkthroughs',
        'Annotated Step-by-Step Blog Guides',
        'Account Recovery Audit Template',
      ],
      bn: [
        '৮টি পূর্ণাঙ্গ ইউটিউব ভিডিও টিউটোরিয়াল',
        'স্ক্রিনশটসহ লিখিত ব্লগ গাইড',
        'অ্যাকাউন্ট সুরক্ষা অডিট তালিকা',
      ],
    },
    impact: {
      en: 'Over 42,000 combined video views with a 94% positive feedback ratio.',
      bn: '৪২,০০০+ ভিডিও ভিউ এবং ৯৪% ইতিবাচক দর্শক প্রতিক্রিয়া।',
    },
    image: IMAGES.techTutorials,
    imageAlt: {
      en: 'Minimalist creator desk with laptop and studio microphone',
      bn: 'ল্যাপটপ ও স্টুডিও মাইক্রোফোনসহ মিনিমালিস্ট ক্রিয়েটর ডেস্ক',
    },
  },
  {
    id: 'creator-desk-workflow',
    category: 'content-creation',
    categoryLabel: {en: 'Content Creation', bn: 'কনটেন্ট ক্রিয়েশন'},
    year: '2025',
    format: {en: 'Production System & Studio Blueprint', bn: 'প্রোডাকশন সিস্টেম ও স্টুডিও ব্লুপ্রিন্ট'},
    title: {
      en: 'Lean Educational Studio Blueprint',
      bn: 'কম বাজেটে প্রফেশনাল ইউটিউব স্টুডিও সিস্টেম',
    },
    summary: {
      en: 'A repeatable filming, audio-cleaning, and editing pipeline tailored for solo Bangladeshi tech educators.',
      bn: 'একক টেক ক্রিয়েটরদের জন্য সহজলভ্য লাইটিং, ক্রিস্প অডিও ও দ্রুত ভিডিও এডিটিং ওয়ার্কফ্লো।',
    },
    description: {
      en: 'Proving that clarity beats expensive gear, this project documents Mosarof Creator Hub’s exact recording pipeline: acoustic foam placement, natural window diffusion, vocal EQ presets, and screen-recording zoom callouts that keep mobile viewers engaged.',
      bn: 'দামী ক্যামেরার চেয়ে পরিচ্ছন্ন উপস্থাপনাই যে আসল—তা প্রমাণ করতেই এই ব্লুপ্রিন্ট। রুম অ্যাকোস্টিক, প্রাকৃতিক আলো, ভোকাল সাউন্ড সেটিংস এবং মোবাইল দর্শকদের জন্য স্পষ্ট স্ক্রিন জুম টেকনিক এখানে সাজানো হয়েছে।',
    },
    deliverables: {
      en: [
        'Studio Lighting & Mic Placement Map',
        'Screen-Recording Editing Checklist',
        'Bilingual Thumbnail Grid System',
      ],
      bn: [
        'লাইটিং ও মাইক্রোফোন সেটআপ ম্যাপ',
        'স্ক্রিন-রেকর্ডিং এডিটিং চেকলিস্ট',
        'দ্বিভাষিক থাম্বনেইল গ্রিড সিস্টেম',
      ],
    },
    impact: {
      en: 'Cut average tutorial editing turnaround by 40% while improving audio clarity.',
      bn: 'অডিও মান বাড়ানোর পাশাপাশি ভিডিও এডিটিং সময় ৪০% কমিয়েছে।',
    },
    image: IMAGES.youtubeStudio,
    imageAlt: {
      en: 'Bright modern filming desk with camera on tripod and light blue acoustic panel',
      bn: 'হালকা নীল অ্যাকোস্টিক প্যানেল ও ক্যামেরাসহ আধুনিক ইউটিউব স্টুডিও ডেস্ক',
    },
  },
  {
    id: 'bilingual-blog-architecture',
    category: 'blogging',
    categoryLabel: {en: 'Blogging', bn: 'ব্লগিং'},
    year: '2026',
    format: {en: 'Editorial & SEO Framework', bn: 'এডিটোরিয়াল ও এসইও ফ্রেমওয়ার্ক'},
    title: {
      en: 'Bilingual Tech Knowledge Base',
      bn: 'দ্বিভাষিক টেক নলেজ বেস আর্কিটেকচার',
    },
    summary: {
      en: 'Structured editorial templates that translate technical documentation into clear Bangla and English long-form articles.',
      bn: 'জটিল প্রযুক্তিগত তথ্যকে সহজ বাংলা ও ইংরেজি ব্লগে রূপান্তরের কাঠামোগত এডিটোরিয়াল সিস্টেম।',
    },
    description: {
      en: 'Developed to keep technical accuracy intact across both Bengali and English readers, this framework standardizes headline structure, key-takeaway summaries, scannable step blocks, and ethical SEO metadata without keyword stuffing.',
      bn: 'বাংলা ও ইংরেজি উভয় পাঠকের জন্য তথ্যের নির্ভুলতা বজায় রাখতে এই ফ্রেমওয়ার্ক তৈরি। শিরোনাম বিন্যাস, মূল সারাংশ, ধাপে ধাপে নির্দেশনা এবং পরিচ্ছন্ন এসইও মেটাডেটার সমন্বয় এখানে করা হয়েছে।',
    },
    deliverables: {
      en: [
        'Bilingual Article Style Guide',
        'Schema.org & OpenGraph Templates',
        '45+ Published Reference Articles',
      ],
      bn: [
        'দ্বিভাষিক আর্টিকেল স্টাইল গাইড',
        'স্কিমা ও ওপেনগ্রাফ এসইও টেমপ্লেট',
        '৪৫+ প্রকাশিত রেফারেন্স আর্টিকেল',
      ],
    },
    impact: {
      en: 'Consistent organic search readership with 4m 20s average reading duration.',
      bn: 'গড়ে ৪ মিনিট ২০ সেকেন্ড পাঠকালসহ নিয়মিত অর্গানিক পাঠক প্রবৃদ্ধি।',
    },
    image: IMAGES.digitalSafety,
    imageAlt: {
      en: 'Editorial notebook, fountain pen, and smartphone on clean white surface',
      bn: 'সাদা টেবিলে নোটবুক, কলম এবং স্মার্টফোন',
    },
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'mobile-banking-otp-pin-safety-rules',
    category: 'mobile-banking',
    categoryLabel: {en: 'Mobile Banking', bn: 'মোবাইল ব্যাংকিং'},
    publishedAt: {en: 'November 18, 2026', bn: '১৮ নভেম্বর, ২০২৬'},
    readTime: {en: '5 min read', bn: '৫ মিনিট পাঠ'},
    title: {
      en: '5 Essential Habits to Keep Your Mobile Banking Account Safe from Scams',
      bn: 'মোবাইল ব্যাংকিং অ্যাকাউন্ট প্রতারণা থেকে সুরক্ষিত রাখার ৫টি জরুরি অভ্যাস',
    },
    excerpt: {
      en: 'Scammers rely on urgency and social engineering rather than hacking. Learn how to verify real alerts, protect your OTP, and lock down your SIM.',
      bn: 'প্রতারকরা সাধারণত প্রযুক্তির চেয়ে মানুষের তাড়াহুড়োকে কাজে লাগায়। জানুন কীভাবে আসল মেসেজ চিনবেন, ওটিপি রক্ষা করবেন এবং সিম সুরক্ষিত রাখবেন।',
    },
    content: {
      en: [
        'Mobile financial services have transformed everyday life across Bangladesh—making utility bill payments, remittances, and small business transactions effortless. Yet as adoption grows, social-engineering scams have become smarter and more convincing.',
        'The single most important rule to remember is that no official customer care representative, bank officer, or prize coordinator will ever ask for your 4-digit or 5-digit PIN or your one-time verification code (OTP). Even if the caller sounds polite or knows your name, ending the call immediately protects your balance.',
        'Second, always inspect incoming SMS sender IDs before acting on "wrong number" refund requests. Scammers frequently send fake plain-number text messages formatted to look like a cash-in notification, then call asking you to return the money. Always verify your actual balance inside the official app or via USSD before sending a single taka.',
        'Third, enable a SIM PIN on your primary mobile number. Because mobile wallets are tied directly to your phone number, losing an unlocked SIM card creates unnecessary risk. Setting a SIM PIN takes less than one minute in your phone security settings.',
        'Finally, keep your mobile banking app updated strictly through the official Google Play Store or Apple App Store, and avoid logging into wallet accounts over public shared Wi-Fi networks without mobile data.',
      ],
      bn: [
        'মোবাইল ফিন্যান্সিয়াল সার্ভিস আমাদের দৈনন্দিন লেনদেন, বিল পরিশোধ এবং ক্ষুদ্র ব্যবসাকে অনেক সহজ করেছে। তবে ব্যবহার বাড়ার সাথে সাথে সামাজিক কৌশল বা সোশ্যাল ইঞ্জিনিয়ারিং প্রতারণার ধরনও বদলেছে।',
        'প্রথম এবং সবচেয়ে গুরুত্বপূর্ণ নিয়ম হলো—কোনো অফিশিয়াল কাস্টমার কেয়ার প্রতিনিধি বা ব্যাংক কর্মকর্তা কখনোই আপনার গোপন পিন (PIN) কিংবা ওটিপি (OTP) কোড জানতে চাইবেন না। কলার যতই বিনয়ী হন বা আপনার ব্যক্তিগত তথ্য জানুন না কেন, পিন বা ওটিপি চাইলে সাথে সাথে কল কেটে দিন।',
        'দ্বিতীয়ত, "ভুল করে টাকা চলে গেছে" এমন কল পেলে কখনোই তাড়াহুড়ো করে টাকা ফেরত পাঠাবেন না। প্রতারকরা অনেক সময় সাধারণ নম্বর থেকে ভুয়া ক্যাশ-ইন মেসেজ পাঠায়। টাকা পাঠানোর আগে অবশ্যই অফিশিয়াল অ্যাপ বা ইউএসএসডি কোডে ঢুকে প্রকৃত ব্যালেন্স যাচাই করে নিন।',
        'তৃতীয়ত, আপনার ব্যবহৃত সিম কার্ডে একটি সিম পিন (SIM PIN) চালু রাখুন। ফোন হারিয়ে গেলে বা চুরি হলে সিম লক করা থাকলে কেউ আপনার সিম অন্য ফোনে ঢুকিয়ে ওটিপি নিতে পারবে না। ফোনের সিকিউরিটি সেটিংস থেকে এটি চালু করতে এক মিনিটেরও কম সময় লাগে।',
        'সবশেষে, সবসময় গুগল প্লে স্টোর বা অ্যাপল অ্যাপ স্টোর থেকে অফিশিয়াল অ্যাপ আপডেট রাখুন এবং অপরিচিত পাবলিক ওয়াই-ফাই ব্যবহার করে আর্থিক লেনদেন করা থেকে বিরত থাকুন।',
      ],
    },
    keyTakeaways: {
      en: [
        'Never share PINs, OTPs, or screen-sharing codes with anyone.',
        'Verify your real wallet balance inside the app before returning "mistaken" transfers.',
        'Activate a SIM PIN lock in your smartphone security settings.',
      ],
      bn: [
        'পিন, ওটিপি বা স্ক্রিন-শেয়ারিং কোড কখনোই কারো সাথে শেয়ার করবেন না।',
        'ভুলবশত টাকা আসার দাবি করলে আগে অ্যাপে ঢুকে আসল ব্যালেন্স যাচাই করুন।',
        'ফোনের সেটিংস থেকে সিম কার্ডে সিম পিন লক চালু রাখুন।',
      ],
    },
    image: IMAGES.mobileBanking,
    imageAlt: {
      en: 'Smartphone mobile banking interface on white desk',
      bn: 'সাদা ডেস্কে মোবাইল ব্যাংকিং অ্যাপ ইন্টারফেস',
    },
  },
  {
    id: 'blog-2',
    slug: 'two-factor-authentication-google-account-guide',
    category: 'tech-tutorials',
    categoryLabel: {en: 'Tech Tutorials', bn: 'টেক টিউটোরিয়াল'},
    publishedAt: {en: 'November 10, 2026', bn: '১০ নভেম্বর, ২০২৬'},
    readTime: {en: '6 min read', bn: '৬ মিনিট পাঠ'},
    title: {
      en: 'How to Set Up Rock-Solid Two-Factor Authentication Without Getting Locked Out',
      bn: 'লকআউট হওয়ার ঝুঁকি ছাড়াই গুগল ও সোশ্যাল অ্যাকাউন্টে ২-স্তরের নিরাপত্তা সেটআপ',
    },
    excerpt: {
      en: 'Passwords alone are no longer enough. Here is a practical step-by-step setup using authenticator apps and offline backup codes.',
      bn: 'শুধু পাসওয়ার্ড এখন আর যথেষ্ট নয়। অথেনটিকেটর অ্যাপ ও ব্যাকআপ কোড ব্যবহার করে নিরাপদ ২-স্তরের ভেরিফিকেশন চালুর সহজ নিয়ম।',
    },
    content: {
      en: [
        'Most creators and everyday smartphone users turn on Two-Factor Authentication (2FA) using only SMS text messages—and then run into trouble when switching SIM cards or traveling abroad.',
        'A stronger and more reliable method is using a dedicated Authenticator app (such as Google Authenticator or Ente Auth) alongside printed 8-digit backup codes stored safely in a physical notebook.',
        'Start by opening your Google Account Security panel, selecting 2-Step Verification, and adding an Authenticator app by scanning the QR code. Once verified, immediately generate your 10 single-use backup codes.',
        'Store those backup codes offline—not inside a public screenshot folder—so even if your phone is damaged or reset, you can regain full access to your email, YouTube channel, and cloud photos in minutes.',
      ],
      bn: [
        'অনেক ব্যবহারকারীই টু-ফ্যাক্টর অথেনটিকেশন (2FA) হিসেবে শুধু এসএমএস কোড ব্যবহার করেন, কিন্তু সিম হারিয়ে গেলে বা নেটওয়ার্ক সমস্যায় পড়লে অ্যাকাউন্ট পুনরুদ্ধারে জটিলতায় পড়েন।',
        'এর চেয়ে অনেক বেশি নিরাপদ ও নির্ভরযোগ্য পদ্ধতি হলো অথেনটিকেটর অ্যাপ (যেমন Google Authenticator) এবং কাগজে লিখে রাখা অফলাইন ব্যাকআপ কোড ব্যবহার করা।',
        'প্রথমে আপনার গুগল অ্যাকাউন্টের Security অপশনে গিয়ে 2-Step Verification চালু করুন এবং Authenticator App যোগ করুন। কিউআর কোড স্ক্যান করার পরই ১০টি ওয়ান-টাইম ব্যাকআপ কোড ডাউনলোড বা নোট করে রাখুন।',
        'এই ব্যাকআপ কোডগুলো ফোনের গ্যালারিতে স্ক্রিনশট হিসেবে না রেখে একটি নিরাপদ ডায়েরিতে লিখে রাখুন। এতে ফোন নষ্ট বা রিসেট হলেও আপনি সহজেই ইমেইল, ইউটিউব চ্যানেল ও ক্লাউড ফটো ফিরে পাবেন।',
      ],
    },
    keyTakeaways: {
      en: [
        'Prefer Authenticator apps over SMS OTPs whenever possible.',
        'Save 10 offline backup codes in a physical notebook.',
        'Review connected third-party apps every three months.',
      ],
      bn: [
        'সম্ভব হলে এসএমএসের বদলে অথেনটিকেটর অ্যাপ ব্যবহার করুন।',
        'জরুরি সময়ের জন্য ১০টি ব্যাকআপ কোড অফলাইনে সংরক্ষণ করুন।',
        'প্রতি ৩ মাস পরপর অ্যাকাউন্টের থার্ড-পার্টি অ্যাপ অ্যাক্সেস পরীক্ষা করুন।',
      ],
    },
    image: IMAGES.digitalSafety,
    imageAlt: {
      en: 'Journal, brass pen, and smartphone symbolizing digital account security',
      bn: 'ডিজিটাল নিরাপত্তার প্রতীক হিসেবে নোটবুক, কলম ও স্মার্টফোন',
    },
  },
  {
    id: 'blog-3',
    slug: 'recording-crisp-bangla-tech-tutorials-on-budget',
    category: 'content-creation',
    categoryLabel: {en: 'Content Creation', bn: 'কনটেন্ট ক্রিয়েশন'},
    publishedAt: {en: 'November 02, 2026', bn: '০২ নভেম্বর, ২০২৬'},
    readTime: {en: '4 min read', bn: '৪ মিনিট পাঠ'},
    title: {
      en: 'Why Clear Audio Matters More Than an Expensive Camera for Tech Creators',
      bn: 'টেক ভিডিওতে দামী ক্যামেরার চেয়ে স্পষ্ট অডিও কেন বেশি গুরুত্বপূর্ণ',
    },
    excerpt: {
      en: 'Viewers forgive average lighting, but echo and background noise make them click away. Practical room acoustics tips for solo creators.',
      bn: 'দর্শকরা সাধারণ লাইটিং মানিয়ে নিলেও কটু শব্দ বা ইকো থাকলে ভিডিও ছেড়ে দেন। ঘরোয়া পরিবেশে পরিষ্কার ভয়েস রেকর্ডিংয়ের কার্যকর কৌশল।',
    },
    content: {
      en: [
        'When starting a technology tutorial channel, it is tempting to spend months researching mirrorless cameras. In reality, tutorial viewers watch primarily to solve a problem—and they rely on your voice to guide them.',
        'Positioning a dynamic USB or XLR microphone 15 to 20 centimeters from your mouth, angled slightly off-axis, immediately reduces room echo and keyboard clicks.',
        'Soft furnishings such as curtains, rugs, and simple wall acoustic panels absorb harsh reflections far better than any post-processing noise-reduction filter.',
        'Pair clean audio with zoomed-in screen recordings (125% to 150% UI scale) so viewers watching on 6-inch mobile screens can read every menu option effortlessly.',
      ],
      bn: [
        'টেক টিউটোরিয়াল চ্যানেল শুরু করার সময় অনেকেই দামী ক্যামেরা কেনার পেছনে বেশি সময় ব্যয় করেন। কিন্তু বাস্তবে দর্শকরা কোনো সমস্যা সমাধানের জন্য আপনার কথার নির্দেশনাই সবচেয়ে মনোযোগ দিয়ে শোনেন।',
        'মুখ থেকে ১৫-২০ সেন্টিমিটার দূরত্বে সামান্য কোনাকুনিভাবে একটি ভালো মাইক্রোফোন সেট করলে ঘরের ইকো ও কিবোর্ডের আওয়াজ অনেকটাই কমে যায়।',
        'জানালার ভারী পর্দা, কার্পেট বা সাধারণ অ্যাকোস্টিক ফোম সফটওয়্যার ফিল্টারের চেয়েও ভালোভাবে অপ্রয়োজনীয় প্রতিধ্বনি কমাতে সাহায্য করে।',
        'পরিচ্ছন্ন অডিওর সাথে স্ক্রিন-রেকর্ডিং ভিডিওতে গুরুত্বপূর্ণ মেনুগুলো জুম করে দেখালে মোবাইল ব্যবহারকারী দর্শকরা খুব সহজেই প্রতিটি ধাপ অনুসরণ করতে পারেন।',
      ],
    },
    keyTakeaways: {
      en: [
        'Keep the microphone 15–20cm away and slightly off-axis.',
        'Use curtains and soft surfaces to tame room reverb naturally.',
        'Zoom into mobile and desktop UI menus during tutorials.',
      ],
      bn: [
        'মাইক্রোফোন মুখ থেকে ১৫-২০ সেমি দূরত্বে রাখুন।',
        'ঘরের প্রতিধ্বনি কমাতে পর্দা ও অ্যাকোস্টিক প্যানেল ব্যবহার করুন।',
        'মোবাইল দর্শকদের সুবিধার্থে স্ক্রিন-রেকর্ডিংয়ে মেনুগুলো জুম করে দেখান।',
      ],
    },
    image: IMAGES.techTutorials,
    imageAlt: {
      en: 'Clean podcast microphone and laptop desk for tutorial recording',
      bn: 'টিউটোরিয়াল রেকর্ডিংয়ের জন্য মাইক্রোফোন ও ল্যাপটপ সেটআপ',
    },
  },
  {
    id: 'blog-4',
    slug: 'structuring-evergreen-bilingual-tech-blog',
    category: 'blogging',
    categoryLabel: {en: 'Blogging', bn: 'ব্লগিং'},
    publishedAt: {en: 'October 24, 2026', bn: '২৪ অক্টোবর, ২০২৬'},
    readTime: {en: '5 min read', bn: '৫ মিনিট পাঠ'},
    title: {
      en: 'Writing Evergreen Tech Guides That Readers Bookmark and Trust',
      bn: 'পাঠকের আস্থা অর্জনকারী চিরসবুজ টেক ব্লগ লেখার কার্যকর কাঠামো',
    },
    excerpt: {
      en: 'How to organize headlines, verified step lists, and bilingual terminology so your blog posts stay useful for years.',
      bn: 'শিরোনাম, যাচাইকৃত ধাপ এবং সহজ দ্বিভাষিক পরিভাষা ব্যবহার করে কীভাবে দীর্ঘদিন কার্যকর থাকা ব্লগ আর্টিকেল লিখবেন।',
    },
    content: {
      en: [
        'Great tutorial writing respects the reader’s time. Before writing a single paragraph, define the exact question your reader typed into Google and place the core answer in the opening three lines.',
        'When writing in Bengali about technical topics, keep universally recognized terms like "Two-Factor Authentication", "Cloud Backup", or "QR Code" clear alongside natural Bengali explanations rather than forcing awkward literal translations.',
        'Always test every button name and menu path on an updated device before hitting publish, and add a "Last Verified" date so readers know the instructions still match current app screens.',
      ],
      bn: [
        'ভালো টেক রাইটিং সবসময় পাঠকের সময়ের মূল্য দেয়। লেখা শুরু করার আগেই ঠিক করুন পাঠক কোন নির্দিষ্ট সমস্যার সমাধান খুঁজছেন এবং শুরুর তিন লাইনেই তার মূল উত্তর তুলে ধরুন।',
        'বাংলায় প্রযুক্তি নিয়ে লেখার সময় "QR Code", "Cloud Backup" বা "OTP"-এর মতো প্রচলিত শব্দগুলো অপরিবর্তিত রেখে সহজ বাংলায় তার কাজ বুঝিয়ে দিলে পাঠকের বুঝতে অনেক সুবিধা হয়।',
        'প্রকাশ করার আগে প্রতিটি সেটিংস বা বাটনের নাম নতুন করে যাচাই করে নেওয়া উচিত, যাতে পাঠক নির্দেশনা অনুসরণ করে কোনো বিভ্রান্তিতে না পড়েন।',
      ],
    },
    keyTakeaways: {
      en: [
        'Answer the reader’s main question within the first three lines.',
        'Blend natural Bengali prose with clear, standard tech terms.',
        'Verify app menu labels before publishing any guide.',
      ],
      bn: [
        'শুরুর তিন লাইনের মধ্যেই পাঠকের মূল প্রশ্নের উত্তর দিন।',
        'সহজ বাংলার সাথে প্রচলিত প্রযুক্তিগত পরিভাষা স্পষ্টভাবে ব্যবহার করুন।',
        'আর্টিকেল প্রকাশের আগে অ্যাপের মেনুগুলো সরাসরি যাচাই করুন।',
      ],
    },
    image: IMAGES.digitalSafety,
    imageAlt: {
      en: 'Writing desk with notebook and brass fountain pen',
      bn: 'ব্লগ লেখার জন্য নোটবুক ও কলমসহ পরিচ্ছন্ন ডেস্ক',
    },
  },
];

export const YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'yt-1',
    // Replace with your exact YouTube video ID (e.g. from youtube.com/watch?v=VIDEO_ID)
    youtubeId: 'dQw4w9WgXcQ',
    category: 'mobile-banking',
    categoryLabel: {en: 'Mobile Banking', bn: 'মোবাইল ব্যাংকিং'},
    duration: '11:24',
    publishedAt: {en: 'Nov 2026', bn: 'নভেম্বর ২০২৬'},
    viewsLabel: {en: '28K views', bn: '২৮ হাজার ভিউ'},
    title: {
      en: 'Complete Mobile Banking Security Checklist (2026 Edition)',
      bn: 'মোবাইল ব্যাংকিং নিরাপত্তা চেকলিস্ট ২০২৬ — পিন, ওটিপি ও সিম সুরক্ষা',
    },
    description: {
      en: 'Step-by-step demonstration of how scammers trick users with fake cash-in messages, plus exact phone settings to protect your mobile wallet.',
      bn: 'ভুয়া ক্যাশ-ইন মেসেজ ও প্রতারণামূলক কল থেকে বাঁচার কৌশল এবং ফোনের জরুরি সিকিউরিটি সেটিংসের লাইভ ডেমো।',
    },
    thumbnail: IMAGES.mobileBanking,
    thumbnailAlt: {
      en: 'Mobile banking tutorial video thumbnail',
      bn: 'মোবাইল ব্যাংকিং টিউটোরিয়াল ভিডিও থাম্বনেইল',
    },
  },
  {
    id: 'yt-2',
    youtubeId: 'M7lc1UVf-VE',
    category: 'tech-tutorials',
    categoryLabel: {en: 'Tech Tutorials', bn: 'টেক টিউটোরিয়াল'},
    duration: '14:08',
    publishedAt: {en: 'Oct 2026', bn: 'অক্টোবর ২০২৬'},
    viewsLabel: {en: '35K views', bn: '৩৫ হাজার ভিউ'},
    title: {
      en: 'Zero-Loss Google Drive & Photos Backup Setup for Android',
      bn: 'ডেটা না হারিয়ে অ্যান্ড্রয়েডে গুগল ড্রাইভ ও ফটোস ব্যাকআপ সেটআপ',
    },
    description: {
      en: 'Learn how to organize cloud storage, stop duplicate backups, and recover contacts and photos effortlessly when switching phones.',
      bn: 'নতুন ফোন বদলানোর সময় কীভাবে কনট্যাক্ট, ছবি ও জরুরি ফাইল ক্লাউডে নিরাপদ রাখবেন তার বিস্তারিত টিউটোরিয়াল।',
    },
    thumbnail: IMAGES.techTutorials,
    thumbnailAlt: {
      en: 'Tech tutorial laptop and microphone studio thumbnail',
      bn: 'টেক টিউটোরিয়াল ল্যাপটপ ও মাইক্রোফোন থাম্বনেইল',
    },
  },
  {
    id: 'yt-3',
    youtubeId: 'aqz-KE-bpKQ',
    category: 'creator-workflow',
    categoryLabel: {en: 'Creator Workflow', bn: 'ক্রিয়েটর ওয়ার্কফ্লো'},
    duration: '09:45',
    publishedAt: {en: 'Oct 2026', bn: 'অক্টোবর ২০২৬'},
    viewsLabel: {en: '19K views', bn: '১৯ হাজার ভিউ'},
    title: {
      en: 'Inside My Bright Minimalist YouTube Desk & Audio Setup',
      bn: 'আমার মিনিমালিস্ট ইউটিউব স্টুডিও ডেস্ক ও সাউন্ড সেটআপ ট্যুর',
    },
    description: {
      en: 'A transparent walkthrough of my camera angle, microphone gain, daylight setup, and screen-recording workflow for educational creators.',
      bn: 'ক্যামেরা অ্যাঙ্গেল, মাইক্রোফোন সেটিংস, প্রাকৃতিক আলো এবং এডুকেশনাল ভিডিও তৈরির সম্পূর্ণ ওয়ার্কফ্লো।',
    },
    thumbnail: IMAGES.youtubeStudio,
    thumbnailAlt: {
      en: 'YouTube studio desk filming setup',
      bn: 'ইউটিউব স্টুডিও ডেস্ক সেটআপ',
    },
  },
  {
    id: 'yt-4',
    youtubeId: 'ysz5S6PUM-U',
    category: 'tech-tutorials',
    categoryLabel: {en: 'Tech Tutorials', bn: 'টেক টিউটোরিয়াল'},
    duration: '08:52',
    publishedAt: {en: 'Sep 2026', bn: 'সেপ্টেম্বর ২০২৬'},
    viewsLabel: {en: '22K views', bn: '২২ হাজার ভিউ'},
    title: {
      en: 'How to Spot Phishing Links & Fake App Permissions Instantly',
      bn: 'ফিশিং লিংক ও ক্ষতিকর অ্যাপ পারমিশন মুহূর্তেই চেনার উপায়',
    },
    description: {
      en: 'Understand URL inspection, Android Accessibility permission red flags, and safe browsing habits in plain everyday language.',
      bn: 'ভুয়া ওয়েব লিংক যাচাই এবং অ্যান্ড্রয়েডের অপ্রয়োজনীয় অ্যাপ পারমিশন বন্ধ করার সহজ ও কার্যকর নিয়ম।',
    },
    thumbnail: IMAGES.digitalSafety,
    thumbnailAlt: {
      en: 'Digital safety and phishing prevention thumbnail',
      bn: 'ডিজিটাল নিরাপত্তা ও ফিশিং প্রতিরোধ থাম্বনেইল',
    },
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@MosarofCreatorBD',
    url: 'https://www.youtube.com/@MosarofCreatorBD',
    audienceCount: '52K+',
    audienceLabel: {en: 'Subscribers', bn: 'সাবস্ক্রাইবার'},
    focus: {
      en: 'Weekly deep-dive tech tutorials, mobile banking safety demos, and creator desk workflows.',
      bn: 'সাপ্তাহিক বিস্তারিত টেক টিউটোরিয়াল, মোবাইল ব্যাংকিং নিরাপত্তা ডেমো এবং ক্রিয়েটর গাইড।',
    },
    ctaLabel: {en: 'Visit Channel', bn: 'চ্যানেল দেখুন'},
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'fb.com/MosarofCreatorBD',
    url: 'https://www.facebook.com/',
    audienceCount: '48K+',
    audienceLabel: {en: 'Page Followers', bn: 'পেজ ফলোয়ার'},
    focus: {
      en: 'Quick Bangla safety alerts, visual carousels on mobile banking scams, and community Q&A.',
      bn: 'দ্রুত বাংলা সচেতনতা পোস্ট, মোবাইল ব্যাংকিং স্ক্যাম সতর্কতা এবং কমিউনিটি প্রশ্নোত্তর।',
    },
    ctaLabel: {en: 'Follow Page', bn: 'পেজ ফলো করুন'},
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@mosarof.creator.bd',
    url: 'https://www.instagram.com/',
    audienceCount: '18K+',
    audienceLabel: {en: 'Followers', bn: 'ফলোয়ার'},
    focus: {
      en: '60-second tech tips Reels, studio setup snapshots, and clean UI productivity carousels.',
      bn: '৬০ সেকেন্ডের টেক টিপস রিলস, স্টুডিও আপডেট এবং প্রোডাক্টিভিটি ক্যারোজেল।',
    },
    ctaLabel: {en: 'View Profile', bn: 'প্রোফাইল দেখুন'},
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'in/mosarof-hossain',
    url: 'https://www.linkedin.com/',
    audienceCount: '9.5K+',
    audienceLabel: {en: 'Connections', bn: 'কানেকশন'},
    focus: {
      en: 'Digital literacy commentary, bilingual content strategy, and brand collaboration updates.',
      bn: 'ডিজিটাল স্বাক্ষরতা নিয়ে মতামত, কনটেন্ট স্ট্র্যাটেজি এবং ব্র্যান্ড কোলাবরেশন আপডেট।',
    },
    ctaLabel: {en: 'Connect', bn: 'কানেক্ট করুন'},
  },
  {
    id: 'x',
    platform: 'X',
    handle: '@mosarofbd',
    url: 'https://x.com/',
    audienceCount: '7.2K+',
    audienceLabel: {en: 'Followers', bn: 'ফলোয়ার'},
    focus: {
      en: 'Concise tech threads, digital security warnings, and daily creator notes.',
      bn: 'সংক্ষিপ্ত টেক থ্রেড, ডিজিটাল নিরাপত্তা সতর্কতা এবং দৈনন্দিন ক্রিয়েটর নোটস।',
    },
    ctaLabel: {en: 'Follow on X', bn: 'এক্স-এ ফলো করুন'},
  },
  {
    id: 'telegram',
    platform: 'Telegram',
    handle: 't.me/MosarofCreatorBD',
    url: 'https://t.me/',
    audienceCount: '6.4K+',
    audienceLabel: {en: 'Members', bn: 'সদস্য'},
    focus: {
      en: 'Direct PDF checklists, new YouTube video alerts, and clean resource links without noise.',
      bn: 'সরাসরি পিডিএফ চেকলিস্ট, নতুন ইউটিউব ভিডিও নোটিফিকেশন এবং জরুরি রিসোর্স লিংক।',
    },
    ctaLabel: {en: 'Join Channel', bn: 'চ্যানেলে যুক্ত হোন'},
  },
];

export const UI_COPY: Record<
  Language,
  {
    contactCta: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    portraitCaption: string;
    aboutPreviewTitle: string;
    aboutPreviewBody: string;
    aboutPreviewCta: string;
    featuredPortfolioTitle: string;
    featuredPortfolioSub: string;
    viewAllPortfolio: string;
    latestBlogTitle: string;
    latestBlogSub: string;
    viewAllBlog: string;
    readArticle: string;
    youtubeSpotlightTitle: string;
    youtubeSpotlightSub: string;
    viewAllVideos: string;
    playVideo: string;
    openOnYoutube: string;
    socialBannerTitle: string;
    socialBannerSub: string;
    viewAllSocial: string;
    contactBannerTitle: string;
    contactBannerSub: string;
    contactBannerCta: string;
    pageLabels: Record<PageRoute, {title: string; subtitle: string}>;
    filters: {
      all: string;
      techTutorials: string;
      mobileBanking: string;
      contentCreation: string;
      blogging: string;
      creatorWorkflow: string;
    };
    searchPlaceholder: string;
    noResults: string;
    closeModal: string;
    deliverablesLabel: string;
    impactLabel: string;
    keyTakeawaysLabel: string;
    copyLink: string;
    copied: string;
    copyHandle: string;
    aboutBioTitle: string;
    aboutBioParagraphs: string[];
    pillarsTitle: string;
    timelineTitle: string;
    gearTitle: string;
    gearItems: Array<{label: string; value: string}>;
    contactForm: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topics: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      openEmailApp: string;
      directInfoTitle: string;
      emailField: string;
      locationField: string;
      responseField: string;
      focusField: string;
      focusValue: string;
      errorRequired: string;
      errorEmail: string;
    };
    footerTagline: string;
    footerPagesHeading: string;
    footerTopicsHeading: string;
    footerTopics: string[];
    footerConnectHeading: string;
    footerCopyright: string;
  }
> = {
  en: {
    contactCta: 'Contact',
    heroKicker: 'Mosarof Hossain · YouTube Tech Educator & Creator',
    heroTitle: 'Making technology & mobile banking clear, safe, and practical.',
    heroSubtitle:
      'Welcome to Mosarof Creator BD—the official hub for my YouTube channel. Explore step-by-step tech tutorials, mobile banking safety guides, video walkthroughs, and bilingual blog resources.',
    heroPrimaryCta: 'Explore Portfolio',
    heroSecondaryCta: 'Watch YouTube Videos',
    portraitCaption: 'Mosarof Hossain — Founder of Mosarof Creator BD YouTube Channel',
    aboutPreviewTitle: 'Bridging everyday users and trustworthy digital knowledge',
    aboutPreviewBody:
      'Technology moves fast, and mobile financial tools are now part of daily life. Through my YouTube channel and articles, I explain complex apps, online security, and digital workflows in calm, accessible Bengali and English.',
    aboutPreviewCta: 'Read Full Story',
    featuredPortfolioTitle: 'Selected Creator Projects',
    featuredPortfolioSub:
      'Structured educational series, mobile banking safety playbooks, and digital content systems.',
    viewAllPortfolio: 'All Projects',
    latestBlogTitle: 'Latest Blog Posts',
    latestBlogSub:
      'Practical articles on mobile financial safety, smartphone productivity, and content creation.',
    viewAllBlog: 'Read All Articles',
    readArticle: 'Read Article',
    youtubeSpotlightTitle: 'Featured YouTube Tutorials',
    youtubeSpotlightSub:
      'Watch clear screen-recorded guides and practical digital literacy sessions directly from Mosarof Creator BD.',
    viewAllVideos: 'YouTube Library',
    playVideo: 'Play Video',
    openOnYoutube: 'Watch on YouTube',
    socialBannerTitle: 'Connect Across Platforms',
    socialBannerSub:
      'Follow daily tech tips, mobile banking alerts, and behind-the-scenes creator notes.',
    viewAllSocial: 'All Social Channels',
    contactBannerTitle: 'Have a tutorial request or collaboration idea?',
    contactBannerSub:
      'Reach out for YouTube sponsorships, educational partnerships, digital literacy workshops, or video suggestions.',
    contactBannerCta: 'Get in Touch',
    pageLabels: {
      home: {
        title: 'Mosarof Creator BD',
        subtitle: 'YouTube Tech Channel · Mobile Banking Education · Blogging',
      },
      about: {
        title: 'About Mosarof Hossain',
        subtitle: 'Background, mission, core expertise, and creator studio journey.',
      },
      portfolio: {
        title: 'Creator Portfolio',
        subtitle: 'Educational campaigns, tech guides, and digital content systems.',
      },
      blog: {
        title: 'Tech & Mobile Banking Blog',
        subtitle: 'Verified tutorials and digital safety guides in English and Bengali.',
      },
      youtube: {
        title: 'YouTube Video Library',
        subtitle: 'Embedded walkthroughs on mobile banking safety, apps, and studio workflow.',
      },
      social: {
        title: 'Social Media Hub',
        subtitle: 'Official channels and communities managed by Mosarof Hossain.',
      },
      contact: {
        title: 'Contact & Collaborations',
        subtitle: 'Send a direct message for sponsorships, workshops, or tutorial requests.',
      },
    },
    filters: {
      all: 'All',
      techTutorials: 'Tech Tutorials',
      mobileBanking: 'Mobile Banking',
      contentCreation: 'Content Creation',
      blogging: 'Blogging',
      creatorWorkflow: 'Creator Workflow',
    },
    searchPlaceholder: 'Search articles by topic or keyword...',
    noResults: 'No matching items found. Try clearing the search or switching category.',
    closeModal: 'Close',
    deliverablesLabel: 'Key Deliverables',
    impactLabel: 'Measured Impact',
    keyTakeawaysLabel: 'Key Takeaways',
    copyLink: 'Copy Link',
    copied: 'Copied',
    copyHandle: 'Copy Handle',
    aboutBioTitle: 'Educating with clarity, honesty, and practical examples',
    aboutBioParagraphs: [
      'Hello, I am Mosarof Hossain—a technology educator, digital content creator, and bilingual blogger based in Dhaka, Bangladesh. Over the past several years, I have focused on solving a real everyday gap: while millions of people use smartphones and mobile banking apps daily, reliable and easy-to-follow guidance in plain language remains hard to find.',
      'Through Mosarof Creator BD, I produce thoroughly tested YouTube tutorials and written guides covering mobile banking security, smartphone data protection, cloud workflows, and independent digital publishing. Every video and article is built around real scenarios rather than abstract theory.',
      'Whether you are securing your first digital wallet, backing up family photos safely, or learning how to structure a sustainable tech blog, my goal is to give you clear steps you can apply right away.',
    ],
    pillarsTitle: 'Four Core Pillars of Work',
    timelineTitle: 'Creator Journey',
    gearTitle: 'Creator Desk & Workflow Stack',
    gearItems: [
      {label: 'Video & Camera', value: 'Mirrorless 4K Camera · Clean Daylight & Soft Key Light'},
      {label: 'Audio Pipeline', value: 'Dynamic Broadcast Mic · Treated Acoustic Desk'},
      {label: 'Writing & CMS', value: 'Bilingual Markdown · Structured SEO & Schema'},
      {label: 'Screen Capture', value: '60fps Lossless Capture · Mobile-Readable Zoom Callouts'},
    ],
    contactForm: {
      title: 'Send a Message',
      subtitle: 'Fill out the form below and your inquiry will be prepared for Mosarof Hossain.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Tariqul Islam',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Inquiry Topic',
      topics: [
        'Technology Tutorial Request',
        'Mobile Banking Awareness / Workshop',
        'Brand Collaboration / Sponsorship',
        'Blogging & Content Consultation',
        'General Question',
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Share your question, project idea, or collaboration details...',
      submitBtn: 'Send Message',
      successTitle: 'Message Ready & Logged',
      successBody:
        'Thank you for reaching out! Your message has been recorded in this session. You can also launch your default email app below to send it directly to techmosarof5@gmail.com.',
      sendAnother: 'Write Another Message',
      openEmailApp: 'Send via Email App',
      directInfoTitle: 'Direct Contact Details',
      emailField: 'Direct Email',
      locationField: 'Base Location',
      responseField: 'Typical Reply',
      focusField: 'Open For',
      focusValue: 'YouTube sponsorships, tech education, mobile banking awareness & speaking',
      errorRequired: 'Please enter your name and message.',
      errorEmail: 'Please enter a valid email address.',
    },
    footerTagline:
      'Official portfolio, YouTube channel hub, and bilingual tech knowledge base of Mosarof Hossain (Mosarof Creator BD).',
    footerPagesHeading: 'Pages',
    footerTopicsHeading: 'Focus Areas',
    footerTopics: [
      'Technology Tutorials',
      'Mobile Banking Education',
      'Digital Content Creation',
      'Bilingual Tech Blogging',
    ],
    footerConnectHeading: 'Connect',
    footerCopyright: '© 2026 Mosarof Hossain · Mosarof Creator BD. All rights reserved.',
  },
  bn: {
    contactCta: 'যোগাযোগ',
    heroKicker: 'মোশারফ হোসেন · ইউটিউব টেক এডুকেটর ও ক্রিয়েটর',
    heroTitle: 'প্রযুক্তি ও মোবাইল ব্যাংকিং শিক্ষা—সহজ, নিরাপদ ও বাস্তবসম্মতভাবে।',
    heroSubtitle:
      'Mosarof Creator BD-তে স্বাগতম—এটি আমার ইউটিউব চ্যানেলের অফিশিয়াল ওয়েবসাইট। সহজবোধ্য টেক টিউটোরিয়াল, মোবাইল ব্যাংকিং নিরাপত্তা গাইড, ইউটিউব ভিডিও এবং বাংলা-ইংরেজি ব্লগ এখানে একসাথে পাবেন।',
    heroPrimaryCta: 'পোর্টফোলিও দেখুন',
    heroSecondaryCta: 'ইউটিউব ভিডিও দেখুন',
    portraitCaption: 'মোশারফ হোসেন — Mosarof Creator BD ইউটিউব চ্যানেলের প্রতিষ্ঠাতা',
    aboutPreviewTitle: 'সাধারণ মানুষ ও নির্ভরযোগ্য ডিজিটাল জ্ঞানের সেতুবন্ধন',
    aboutPreviewBody:
      'প্রযুক্তি দ্রুত এগোচ্ছে এবং মোবাইল ব্যাংকিং এখন প্রতিদিনের অংশ। আমার ইউটিউব চ্যানেল ও ব্লগের মাধ্যমে জটিল অ্যাপ, অনলাইন নিরাপত্তা এবং ডিজিটাল কাজের নিয়মগুলো সহজ বাংলা ও ইংরেজিতে সবার কাছে পৌঁছে দেওয়াই আমার লক্ষ্য।',
    aboutPreviewCta: 'বিস্তারিত জানুন',
    featuredPortfolioTitle: 'নির্বাচিত ক্রিয়েটর প্রজেক্ট',
    featuredPortfolioSub:
      'শিক্ষামূলক কনটেন্ট সিরিজ, মোবাইল ব্যাংকিং সুরক্ষা গাইডবুক ও ডিজিটাল প্রজেক্টসমূহ।',
    viewAllPortfolio: 'সব প্রজেক্ট দেখুন',
    latestBlogTitle: 'সাম্প্রতিক ব্লগ পোস্ট',
    latestBlogSub:
      'মোবাইল ফিন্যান্সিয়াল নিরাপত্তা, স্মার্টফোন টিপস ও ডিজিটাল কনটেন্ট তৈরির বাস্তবধর্মী লেখা।',
    viewAllBlog: 'সব ব্লগ পড়ুন',
    readArticle: 'সম্পূর্ণ পড়ুন',
    youtubeSpotlightTitle: 'নির্বাচিত ইউটিউব টিউটোরিয়াল',
    youtubeSpotlightSub:
      'Mosarof Creator BD ইউটিউব চ্যানেলের স্পষ্ট স্ক্রিন-রেকর্ডিং গাইড ও সচেতনতামূলক ভিডিও সরাসরি এখান থেকেই দেখুন।',
    viewAllVideos: 'সব ভিডিও দেখুন',
    playVideo: 'ভিডিও চালান',
    openOnYoutube: 'ইউটিউবে দেখুন',
    socialBannerTitle: 'সব সোশ্যাল মিডিয়ায় যুক্ত থাকুন',
    socialBannerSub:
      'প্রতিদিনের টেক টিপস, মোবাইল ব্যাংকিং সতর্কতা ও নতুন ইউটিউব ভিডিও আপডেট পেতে ফলো করুন।',
    viewAllSocial: 'সোশ্যাল লিংকসমূহ',
    contactBannerTitle: 'কোনো টিউটোরিয়াল অনুরোধ বা কোলাবরেশনের পরিকল্পনা আছে?',
    contactBannerSub:
      'ইউটিউব স্পনসরশিপ, ডিজিটাল সচেতনতা ওয়ার্কশপ কিংবা নতুন ভিডিও অনুরোধের জন্য সরাসরি যোগাযোগ করুন।',
    contactBannerCta: 'যোগাযোগ করুন',
    pageLabels: {
      home: {
        title: 'Mosarof Creator BD',
        subtitle: 'ইউটিউব টেক চ্যানেল · মোবাইল ব্যাংকিং শিক্ষা · ব্লগিং',
      },
      about: {
        title: 'মোশারফ হোসেন সম্পর্কে',
        subtitle: 'পরিচিতি, লক্ষ্য, কাজের ক্ষেত্র এবং ক্রিয়েটর যাত্রার গল্প।',
      },
      portfolio: {
        title: 'ক্রিয়েটর পোর্টফোলিও',
        subtitle: 'শিক্ষামূলক ক্যাম্পেইন, টেক গাইড ও ডিজিটাল কনটেন্ট সিস্টেম।',
      },
      blog: {
        title: 'টেক ও মোবাইল ব্যাংকিং ব্লগ',
        subtitle: 'বাংলা ও ইংরেজিতে যাচাইকৃত টিউটোরিয়াল ও নিরাপত্তা গাইড।',
      },
      youtube: {
        title: 'ইউটিউব ভিডিও লাইব্রেরি',
        subtitle: 'মোবাইল ব্যাংকিং সুরক্ষা, অ্যাপ ব্যবহার এবং স্টুডিও ওয়ার্কফ্লো ভিডিও।',
      },
      social: {
        title: 'সোশ্যাল মিডিয়া হাব',
        subtitle: 'মোশারফ হোসেনের অফিশিয়াল সোশ্যাল চ্যানেল ও কমিউনিটি লিংক।',
      },
      contact: {
        title: 'যোগাযোগ ও কোলাবরেশন',
        subtitle: 'স্পনসরশিপ, ওয়ার্কশপ বা টিউটোরিয়াল অনুরোধের জন্য সরাসরি বার্তা পাঠান।',
      },
    },
    filters: {
      all: 'সবগুলো',
      techTutorials: 'টেক টিউটোরিয়াল',
      mobileBanking: 'মোবাইল ব্যাংকিং',
      contentCreation: 'কনটেন্ট ক্রিয়েশন',
      blogging: 'ব্লগিং',
      creatorWorkflow: 'ক্রিয়েটর ওয়ার্কফ্লো',
    },
    searchPlaceholder: 'বিষয় বা কীওয়ার্ড দিয়ে ব্লগ খুঁজুন...',
    noResults: 'কোনো ফলাফল পাওয়া যায়নি। অন্য ক্যাটাগরি বা কীওয়ার্ড চেষ্টা করুন।',
    closeModal: 'বন্ধ করুন',
    deliverablesLabel: 'মূল ডেলিভারেবলস',
    impactLabel: 'প্রভাব ও ফলাফল',
    keyTakeawaysLabel: 'মূল শিক্ষণীয় বিষয়',
    copyLink: 'লিংক কপি করুন',
    copied: 'কপি হয়েছে',
    copyHandle: 'হ্যান্ডেল কপি',
    aboutBioTitle: 'স্পষ্টতা, সততা এবং বাস্তব উদাহরণের মাধ্যমে ডিজিটাল শিক্ষা',
    aboutBioParagraphs: [
      'আসসালামু আলাইকুম, আমি মোশারফ হোসেন—ঢাকা, বাংলাদেশে অবস্থানরত একজন টেকনোলজি এডুকেটর, ডিজিটাল কনটেন্ট ক্রিয়েটর এবং দ্বিভাষিক ব্লগার। গত কয়েক বছর ধরে আমি একটি বাস্তব চাহিদা পূরণে কাজ করছি: আমাদের দেশে কোটি মানুষ প্রতিদিন স্মার্টফোন ও মোবাইল ব্যাংকিং ব্যবহার করলেও সহজ ভাষায় নির্ভরযোগ্য গাইডলাইন এখনো তুলনামূলক কম।',
      'Mosarof Creator BD-এর মাধ্যমে আমি মোবাইল ব্যাংকিং নিরাপত্তা, স্মার্টফোন ডেটা সুরক্ষা, ক্লাউড ব্যাকআপ ও ডিজিটাল পাবলিশিং নিয়ে বাস্তবসম্মত ইউটিউব টিউটোরিয়াল ও ব্লগ তৈরি করি। প্রতিটি ভিডিও এবং ব্লগ বাস্তব অভিজ্ঞতার ভিত্তিতে সাজানো হয়।',
      'আপনি যদি প্রথমবার ডিজিটাল ওয়ালেট নিরাপদ করতে চান, ব্যক্তিগত ছবি ক্লাউডে সুরক্ষিত রাখতে চান কিংবা টেক ব্লগিং শিখতে চান—আমার লক্ষ্য হলো আপনাকে এমন সহজ ধাপ দেওয়া যা এখনই প্রয়োগ করা যায়।',
    ],
    pillarsTitle: 'কাজের ৪টি মূল স্তম্ভ',
    timelineTitle: 'ক্রিয়েটর যাত্রা',
    gearTitle: 'স্টুডিও সেটআপ ও ওয়ার্কফ্লো',
    gearItems: [
      {label: 'ভিডিও ও ক্যামেরা', value: 'মিররলেস ৪কে ক্যামেরা · প্রাকৃতিক আলো ও সফট কি-লাইট'},
      {label: 'অডিও সিস্টেম', value: 'ডায়নামিক ব্রডকাস্ট মাইক · অ্যাকোস্টিক ডেস্ক সেটআপ'},
      {label: 'রাইটিং ও সিএমএস', value: 'দ্বিভাষিক মার্কডাউন · স্ট্রাকচার্ড এসইও ও স্কিমা'},
      {label: 'স্ক্রিন রেকর্ডিং', value: '৬০এফপিএস স্পষ্ট রেকর্ডিং · মোবাইল-বান্ধব জুম কলআউট'},
    ],
    contactForm: {
      title: 'সরাসরি বার্তা পাঠান',
      subtitle: 'নিচের ফর্মটি পূরণ করুন; আপনার বার্তা মোশারফ হোসেনের জন্য প্রস্তুত করা হবে।',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'যেমন: তারিকুল ইসলাম',
      emailLabel: 'ইমেইল ঠিকানা',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'বিষয় নির্বাচন করুন',
      topics: [
        'প্রযুক্তি টিউটোরিয়াল অনুরোধ',
        'মোবাইল ব্যাংকিং সচেতনতা / ওয়ার্কশপ',
        'ব্র্যান্ড কোলাবরেশন / স্পনসরশিপ',
        'ব্লগিং ও কনটেন্ট পরামর্শ',
        'সাধারণ জিজ্ঞাসা',
      ],
      messageLabel: 'আপনার বার্তা',
      messagePlaceholder: 'আপনার প্রশ্ন, প্রজেক্ট আইডিয়া বা কোলাবরেশনের বিস্তারিত লিখুন...',
      submitBtn: 'বার্তা পাঠান',
      successTitle: 'বার্তা সফলভাবে প্রস্তুত হয়েছে',
      successBody:
        'যোগাযোগ করার জন্য ধন্যবাদ! আপনার বার্তাটি সেশনে সংরক্ষিত হয়েছে। সরাসরি techmosarof5@gmail.com-এ পাঠাতে নিচের ইমেইল অ্যাপ বাটনে ক্লিক করতে পারেন।',
      sendAnother: 'আরেকটি বার্তা লিখুন',
      openEmailApp: 'ইমেইল অ্যাপে পাঠান',
      directInfoTitle: 'সরাসরি যোগাযোগের তথ্য',
      emailField: 'অফিশিয়াল ইমেইল',
      locationField: 'অবস্থান',
      responseField: 'উত্তর দেওয়ার সময়',
      focusField: 'যেসব বিষয়ে যোগাযোগ করতে পারেন',
      focusValue: 'ইউটিউব স্পনসরশিপ, টেক এডুকেশন, মোবাইল ব্যাংকিং সচেতনতা ও ওয়ার্কশপ',
      errorRequired: 'অনুগ্রহ করে আপনার নাম এবং বার্তা লিখুন।',
      errorEmail: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।',
    },
    footerTagline:
      'মোশারফ হোসেনের অফিশিয়াল ওয়েবসাইট, Mosarof Creator BD ইউটিউব চ্যানেল হাব ও দ্বিভাষিক টেক ব্লগ।',
    footerPagesHeading: 'পৃষ্ঠাসমূহ',
    footerTopicsHeading: 'কাজের বিষয়',
    footerTopics: [
      'প্রযুক্তি টিউটোরিয়াল',
      'মোবাইল ব্যাংকিং শিক্ষা',
      'ডিজিটাল কনটেন্ট ক্রিয়েশন',
      'দ্বিভাষিক টেক ব্লগিং',
    ],
    footerConnectHeading: 'যুক্ত থাকুন',
    footerCopyright: '© ২০২৬ মোশারফ হোসেন · Mosarof Creator BD। সর্বস্বত্ব সংরক্ষিত।',
  },
};
