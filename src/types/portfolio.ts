export type WorkCategory =
  | 'Instagram Posts'
  | 'Thumbnail Design'
  | 'Video Editing'
  | 'Packaging Design'
  | 'Menu Design';

export type BrandSector =
  | 'Entertainment & Media'
  | 'Fintech & Lifestyle'
  | 'Food & Beverage';

export type ArtworkKey =
  | 'prime-video'
  | 'imdb-india'
  | 'tiger-baby'
  | 'upstox'
  | 'bombae'
  | 'high-creation'
  | 'drinkfree'
  | 'boojee-cafe'
  | 'lumos-cafe'
  | 'study-carousel'
  | 'study-vertical-thumb'
  | 'study-horizontal-thumb'
  | 'study-video-rhythm'
  | 'study-packaging-dieline'
  | 'study-menu-grid';

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface PortfolioItem {
  id: string;
  index: string;
  collection: 'work' | 'study';
  title: string;
  subtitle: string;
  sector: BrandSector | 'Format & Type Study';
  primaryCategory: WorkCategory;
  categories: WorkCategory[];
  deliverables: string[];
  year: string;
  role: string;
  aspectClass: string;
  columnDesktop: 0 | 1 | 2;
  artworkKey: ArtworkKey;
  shortDescription: string;
  brief: string;
  approach: string;
  outcome: string;
  palette: PaletteSwatch[];
  formatSpec: string;
}

export interface BrandRosterGroup {
  sector: BrandSector;
  brands: string[];
}

export interface CapabilityGroup {
  index: string;
  title: WorkCategory;
  summary: string;
  subcategories: string[];
  formats: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}
