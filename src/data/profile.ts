import type { BrandRosterGroup, CapabilityGroup, SocialLink, WorkCategory } from '../types/portfolio';

export const WORK_CATEGORIES: WorkCategory[] = [
  'Instagram Posts',
  'Thumbnail Design',
  'Video Editing',
  'Packaging Design',
  'Menu Design',
];

export const PROFILE = {
  name: 'Anjali',
  mastheadSegments: [
    'ANJALI',
    'GRAPHIC DESIGNER & VIDEO EDITOR',
  ],
  role: 'Graphic Designer & Video Editor',
  scope: 'Brand Collaborations, Visual Design & Video Production',
  location: 'India',
  // Editable placeholder contact details — replace with Anjali's live email and handles
  email: 'hello@anjalicreates.in',
  availability: 'Available for select brand collaborations, retainers & editorial commissions.',
  heroStatement:
    'Designing visuals that stop the scroll. Editing stories built to stay. Graphic design, packaging, and motion across culture, brands, and film.',
  aboutHeading: 'Visual craft meets editorial rhythm.',
  aboutPhilosophy:
    'Simple at the core. Never simplistic. Enough structure to hold together. Enough room to stay interesting.',
  aboutBio: [
    'I am Anjali, an independent graphic designer and video editor working across entertainment, fintech, lifestyle, and hospitality brands in India.',
    'My practice sits at the intersection of still design and moving image—shaping social visual systems, high-impact thumbnails, tactile packaging, editorial cafe menus, and sharp short-form and long-form edits that feel cohesive from the first frame to the final cut.',
  ],
  aboutInterests: [
    'Brand Collaborations',
    'Editorial Typography',
    'Short-Form Pacing',
    'Print & Packaging',
    'Thumbnail Architecture',
    'Menu Systems',
  ],
  socials: [
    {
      label: 'Instagram',
      handle: '@anjalicreates',
      href: 'https://instagram.com/',
    },
    {
      label: 'Behance',
      handle: 'behance.net/anjali',
      href: 'https://behance.net/',
    },
    {
      label: 'YouTube',
      handle: 'youtube.com/@anjali',
      href: 'https://youtube.com/',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/anjali',
      href: 'https://linkedin.com/',
    },
  ] as SocialLink[],
};

export const BRAND_ROSTER: BrandRosterGroup[] = [
  {
    sector: 'Entertainment & Media',
    brands: [
      'Amazon Prime Video India',
      'IMDb India',
      'Tiger Baby Records',
    ],
  },
  {
    sector: 'Fintech & Lifestyle',
    brands: [
      'Upstox',
      'Bombae by Bombay Shaving Company',
      'High Creation Interiors',
      'DrinkFree',
    ],
  },
  {
    sector: 'Food & Beverage',
    brands: [
      'Boojee Cafe',
      'Lumos Cafe',
    ],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: '01',
    title: 'Instagram Posts',
    summary:
      'Editorial static compositions and narrative swipe-through systems built for thumb-stopping clarity and cohesive brand feeds.',
    subcategories: [
      'Single-slide static posts',
      'Multi-slide carousel posts',
    ],
    formats: '4:5 · 1:1',
  },
  {
    index: '02',
    title: 'Thumbnail Design',
    summary:
      'High-contrast typographic and focal-point thumbnail frames engineered for instant legibility across mobile feeds and browse shelves.',
    subcategories: [
      'Vertical thumbnails (Instagram)',
      'Horizontal thumbnails (YouTube)',
    ],
    formats: '9:16 · 16:9',
  },
  {
    index: '03',
    title: 'Video Editing',
    summary:
      'Rhythm-first cuts combining pacing, clean motion typography, sound design cues, and color continuity across social and long-form storytelling.',
    subcategories: [
      'Short-form videos (Reels/Shorts)',
      'Long-form videos (YouTube)',
    ],
    formats: '9:16 · 16:9',
  },
  {
    index: '04',
    title: 'Packaging Design',
    summary:
      'Tactile product packaging and label systems balancing regulatory clarity, shelf presence, and restrained typographic hierarchy.',
    subcategories: [
      'Product packaging and label design',
    ],
    formats: 'Print · Dieline',
  },
  {
    index: '05',
    title: 'Menu Design',
    summary:
      'Warm, scannable print and digital menus crafted for specialty cafes, restaurants, and hospitality spaces with strong visual pacing.',
    subcategories: [
      'Cafe, restaurant, and food & beverage menus',
    ],
    formats: 'Print · Digital',
  },
];

export const NAV_ITEMS = [
  { id: 'index', label: 'Index' },
  { id: 'work', label: 'Work' },
  { id: 'studies', label: 'Studies' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;
