/**
 * PORTFOLIO CONTENT CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit this single file to permanently customize your name, portrait photo,
 * design work, video work, and social media URLs.
 *
 * You can also upload images/videos live in the browser via the "Upload / Edit"
 * controls on any slot—changes persist in your browser's localStorage.
 */

export type DesignFilterCategory = 'ALL' | 'BRANDING' | 'SOCIAL MEDIA' | 'ADVERTISING' | 'CREATIVE';

export type DesignCategoryLabel =
  | 'Brand Identity'
  | 'Logo Design'
  | 'Social Media Creatives'
  | 'Advertising Campaigns'
  | 'Restaurant & Food Designs'
  | 'Marketing Creatives'
  | 'Digital Branding'
  | 'Creative Photo Manipulation';

export type DesignAspect = 'landscape' | 'square' | 'portrait';

export type DesignPlaceholderVariant =
  | 'swiss-brand'
  | 'social-grid'
  | 'campaign-bold'
  | 'culinary-menu'
  | 'photo-prism'
  | 'logo-system';

export interface DesignProject {
  id: string;
  title: string;
  category: DesignCategoryLabel;
  filterGroup: Exclude<DesignFilterCategory, 'ALL'>;
  description: string;
  aspect: DesignAspect;
  /** Replace with your image path (e.g. "/assets/project-01.jpg") or full URL */
  imageUrl: string;
  year: string;
  deliverables: string;
  placeholderVariant: DesignPlaceholderVariant;
}

export type VideoCategoryLabel =
  | 'Instagram Reels'
  | 'Brand Promotional Videos'
  | 'Product Advertisements'
  | 'Food & Restaurant Videos'
  | 'Cinematic Videos'
  | 'Social Media Campaigns';

export type VideoFilterCategory = 'ALL' | 'REELS' | 'COMMERCIAL' | 'CINEMATIC';

export type VideoPlaceholderVariant =
  | 'reel-kinetic'
  | 'brand-promo'
  | 'product-spot'
  | 'food-motion'
  | 'cinema-cut'
  | 'campaign-edit';

export interface VideoProject {
  id: string;
  title: string;
  category: VideoCategoryLabel;
  filterGroup: Exclude<VideoFilterCategory, 'ALL'>;
  description: string;
  aspectRatio: '9:16' | '16:9';
  duration: string;
  /** Replace with your video file path (e.g. "/assets/reel-01.mp4") or direct MP4/WebM URL */
  videoUrl: string;
  /** Optional custom poster thumbnail image URL */
  posterUrl: string;
  placeholderVariant: VideoPlaceholderVariant;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface PortfolioIdentity {
  name: string;
  wordmark: string;
  title: string;
  location: string;
  email: string;
  portraitUrl: string;
  portraitAlt: string;
}

export const INITIAL_IDENTITY: PortfolioIdentity = {
  name: 'YOUR NAME',
  wordmark: 'YOUR NAME',
  title: 'GRAPHIC DESIGNER × VIDEO EDITOR',
  location: 'BASED IN INDIA · WORKING WORLDWIDE',
  email: 'hello@yourportfolio.com',
  // Upload your actual portrait photo in the Hero section or set a path here:
  portraitUrl: '',
  portraitAlt: 'Portrait photograph of the graphic designer and video editor',
};

export const INITIAL_DESIGN_PROJECTS: DesignProject[] = [
  {
    id: 'design-01',
    title: 'Replaceable Project 01 — Visual Identity System',
    category: 'Brand Identity',
    filterGroup: 'BRANDING',
    description:
      'Modular brand guidelines, custom typography pairings, and stationery templates crafted for clean visual recall.',
    aspect: 'landscape',
    imageUrl: '',
    year: '2026',
    deliverables: 'Brand Book · Typography · Stationery',
    placeholderVariant: 'swiss-brand',
  },
  {
    id: 'design-02',
    title: 'Replaceable Project 02 — High-Impact Carousel Series',
    category: 'Social Media Creatives',
    filterGroup: 'SOCIAL MEDIA',
    description:
      'Scroll-stopping vertical social series built on tight geometric grids, sharp contrast, and bold headline hierarchy.',
    aspect: 'portrait',
    imageUrl: '',
    year: '2026',
    deliverables: '9:16 Stories · Carousel System',
    placeholderVariant: 'social-grid',
  },
  {
    id: 'design-03',
    title: 'Replaceable Project 03 — Outdoor & Print Campaign',
    category: 'Advertising Campaigns',
    filterGroup: 'ADVERTISING',
    description:
      'Key campaign art direction designed for print posters, outdoor billboards, and coordinated digital ad placements.',
    aspect: 'square',
    imageUrl: '',
    year: '2025',
    deliverables: 'Key Visuals · OOH Posters · Digital Ads',
    placeholderVariant: 'campaign-bold',
  },
  {
    id: 'design-04',
    title: 'Replaceable Project 04 — Menu & Packaging Direction',
    category: 'Restaurant & Food Designs',
    filterGroup: 'BRANDING',
    description:
      'Editorial menu layouts, takeaway packaging graphics, and table collateral designed for contemporary dining spaces.',
    aspect: 'square',
    imageUrl: '',
    year: '2025',
    deliverables: 'Menu System · Packaging · Signage',
    placeholderVariant: 'culinary-menu',
  },
  {
    id: 'design-05',
    title: 'Replaceable Project 05 — Surreal Composite Poster',
    category: 'Creative Photo Manipulation',
    filterGroup: 'CREATIVE',
    description:
      'Multi-layered visual retouching, dramatic lighting composites, and experimental poster art for cultural releases.',
    aspect: 'portrait',
    imageUrl: '',
    year: '2026',
    deliverables: 'Key Art · Composite Retouching',
    placeholderVariant: 'photo-prism',
  },
  {
    id: 'design-06',
    title: 'Replaceable Project 06 — Monogram & Digital System',
    category: 'Logo Design',
    filterGroup: 'BRANDING',
    description:
      'Scalable geometric logomark, responsive icon suite, and digital branding toolkit engineered for clarity at any size.',
    aspect: 'landscape',
    imageUrl: '',
    year: '2026',
    deliverables: 'Logomark · Grid Spec · Digital Kit',
    placeholderVariant: 'logo-system',
  },
];

export const INITIAL_VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'video-01',
    title: 'Replaceable Reel 01 — Kinetic Typography Cut',
    category: 'Instagram Reels',
    filterGroup: 'REELS',
    description:
      'Fast-paced vertical edit combining beat-synced jump cuts, bold kinetic captions, and crisp sound transitions.',
    aspectRatio: '9:16',
    duration: '00:28',
    videoUrl: '',
    posterUrl: '',
    placeholderVariant: 'reel-kinetic',
  },
  {
    id: 'video-02',
    title: 'Replaceable Film 02 — Brand Manifesto Spot',
    category: 'Brand Promotional Videos',
    filterGroup: 'COMMERCIAL',
    description:
      'Widescreen narrative anthem paced to build emotional momentum, pairing voiceover rhythm with bold graphic titles.',
    aspectRatio: '16:9',
    duration: '01:15',
    videoUrl: '',
    posterUrl: '',
    placeholderVariant: 'brand-promo',
  },
  {
    id: 'video-03',
    title: 'Replaceable Ad 03 — Product Launch Rhythm',
    category: 'Product Advertisements',
    filterGroup: 'COMMERCIAL',
    description:
      'Sharp macro cuts, speed-ramped transitions, and clean callout overlays built for high conversion across ad feeds.',
    aspectRatio: '16:9',
    duration: '00:45',
    videoUrl: '',
    posterUrl: '',
    placeholderVariant: 'product-spot',
  },
  {
    id: 'video-04',
    title: 'Replaceable Reel 04 — Culinary Table Story',
    category: 'Food & Restaurant Videos',
    filterGroup: 'REELS',
    description:
      'Tactile close-up vertical montage capturing kitchen energy, plating rhythm, and ambient foley sound design.',
    aspectRatio: '9:16',
    duration: '00:34',
    videoUrl: '',
    posterUrl: '',
    placeholderVariant: 'food-motion',
  },
  {
    id: 'video-05',
    title: 'Replaceable Film 05 — Atmospheric Visual Essay',
    category: 'Cinematic Videos',
    filterGroup: 'CINEMATIC',
    description:
      'Long-form visual storytelling with restrained pacing, L-cut audio bridges, and intentional widescreen framing.',
    aspectRatio: '16:9',
    duration: '02:10',
    videoUrl: '',
    posterUrl: '',
    placeholderVariant: 'cinema-cut',
  },
  {
    id: 'video-06',
    title: 'Replaceable Campaign 06 — Multi-Format Social Launch',
    category: 'Social Media Campaigns',
    filterGroup: 'REELS',
    description:
      'Modular campaign edit adapted for vertical feeds with punchy opening hooks and cohesive motion typography.',
    aspectRatio: '9:16',
    duration: '00:30',
    videoUrl: '',
    posterUrl: '',
    placeholderVariant: 'campaign-edit',
  },
];

export const INITIAL_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@yourhandle',
    url: 'https://instagram.com/',
  },
  {
    id: 'behance',
    label: 'Behance',
    handle: 'behance.net/yourprofile',
    url: 'https://www.behance.net/',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/yourprofile',
    url: 'https://www.linkedin.com/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@yourchannel',
    url: 'https://www.youtube.com/',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'hello@yourportfolio.com',
    url: 'mailto:hello@yourportfolio.com',
  },
];
