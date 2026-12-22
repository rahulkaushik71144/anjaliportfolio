import type { PortfolioItem } from '../types/portfolio';

export const SELECTED_WORK: PortfolioItem[] = [
  {
    id: 'prime-video-india',
    index: '01',
    collection: 'work',
    title: 'Amazon Prime Video India',
    subtitle: 'Thumbnail Design',
    sector: 'Entertainment & Media',
    primaryCategory: 'Thumbnail Design',
    categories: ['Thumbnail Design', 'Video Editing', 'Instagram Posts'],
    deliverables: [
      'Horizontal thumbnails (YouTube)',
      'Vertical thumbnails (Instagram)',
      'Short-form videos (Reels/Shorts)',
      'Single-slide static posts',
    ],
    year: '2025',
    role: 'Graphic Designer & Video Editor',
    aspectClass: 'aspect-[4/3.65]',
    columnDesktop: 0,
    artworkKey: 'prime-video',
    shortDescription:
      'High-impact key-art thumbnails, episodic static posts, and cut-down promo reels for streaming launches.',
    brief:
      'Translate cinematic titles into crisp vertical and horizontal frames that retain filmic authority even at mobile feed scale.',
    approach:
      'Paired tight architectural typography, controlled cyan-slate contrast grades, and decisive crop ratios across YouTube browse shelves and Instagram launch grids.',
    outcome:
      'Delivered a unified suite of release thumbnails and punchy short-form promo edits engineered to read in under half a second.',
    palette: [
      { name: 'Cinema Void', hex: '#09131C' },
      { name: 'Prime Slate', hex: '#144B63' },
      { name: 'Steel Mist', hex: '#90B8C9' },
      { name: 'Title White', hex: '#F2F5F7' },
    ],
    formatSpec: '16:9 YouTube · 9:16 Reels · 4:5 Static',
  },
  {
    id: 'imdb-india',
    index: '02',
    collection: 'work',
    title: 'IMDb India',
    subtitle: 'Video Editing',
    sector: 'Entertainment & Media',
    primaryCategory: 'Video Editing',
    categories: ['Video Editing', 'Thumbnail Design', 'Instagram Posts'],
    deliverables: [
      'Short-form videos (Reels/Shorts)',
      'Long-form videos (YouTube)',
      'Horizontal thumbnails (YouTube)',
      'Multi-slide carousel posts',
    ],
    year: '2025',
    role: 'Video Editor & Visual Designer',
    aspectClass: 'aspect-[3/4.15]',
    columnDesktop: 1,
    artworkKey: 'imdb-india',
    shortDescription:
      'Editorial film-index reels, creator interview cuts, and bold amber-on-obsidian thumbnail packaging.',
    brief:
      'Bring clarity and tempo to talent interviews, watchlists, and cultural film rankings while keeping the iconic editorial index tone unmistakably crisp.',
    approach:
      'Combined disciplined golden-ochre typographic callouts with rhythm-led dialogue pacing, kinetic title cards, and consistent vertical and horizontal framing.',
    outcome:
      'Built a repeatable visual language across long-form YouTube conversations and fast-paced social Reels without losing editorial poise.',
    palette: [
      { name: 'Screening Black', hex: '#0F0E0C' },
      { name: 'Index Amber', hex: '#D9A72B' },
      { name: 'Warm Nickel', hex: '#8A816E' },
      { name: 'Matte Ivory', hex: '#F2EFE6' },
    ],
    formatSpec: '9:16 Reels · 16:9 YouTube · 4:5 Carousel',
  },
  {
    id: 'tiger-baby-records',
    index: '03',
    collection: 'work',
    title: 'Tiger Baby Records',
    subtitle: 'Instagram Posts',
    sector: 'Entertainment & Media',
    primaryCategory: 'Instagram Posts',
    categories: ['Instagram Posts', 'Video Editing', 'Thumbnail Design'],
    deliverables: [
      'Single-slide static posts',
      'Multi-slide carousel posts',
      'Short-form videos (Reels/Shorts)',
    ],
    year: '2024',
    role: 'Visual Designer & Video Editor',
    aspectClass: 'aspect-[4/3.15]',
    columnDesktop: 2,
    artworkKey: 'tiger-baby',
    shortDescription:
      'Music release visual systems, rhythmic carousel storytelling, and teaser edits grounded in sonic geometry.',
    brief:
      'Craft an unmistakable visual cadence for independent music releases and behind-the-scenes studio dispatches across social feeds.',
    approach:
      'Translated tempo and groove into concentric vinyl motifs, raw cobalt-to-chalk contrast, tactile grain textures, and beat-matched short-form motion teasers.',
    outcome:
      'Established a cohesive release identity where static carousels, teasers, and vertical thumbnails felt like sleeves from the same record label.',
    palette: [
      { name: 'Label Cobalt', hex: '#142347' },
      { name: 'Wax Charcoal', hex: '#111114' },
      { name: 'Studio Silver', hex: '#B9C0CC' },
      { name: 'Vermilion Cue', hex: '#C64A37' },
    ],
    formatSpec: '4:5 Carousel · 1:1 Sleeve · 9:16 Teaser',
  },
  {
    id: 'upstox',
    index: '04',
    collection: 'work',
    title: 'Upstox',
    subtitle: 'Instagram Posts',
    sector: 'Fintech & Lifestyle',
    primaryCategory: 'Instagram Posts',
    categories: ['Instagram Posts', 'Thumbnail Design', 'Video Editing'],
    deliverables: [
      'Multi-slide carousel posts',
      'Single-slide static posts',
      'Horizontal thumbnails (YouTube)',
      'Long-form videos (YouTube)',
    ],
    year: '2025',
    role: 'Graphic Designer & Video Editor',
    aspectClass: 'aspect-[3/4.05]',
    columnDesktop: 0,
    artworkKey: 'upstox',
    shortDescription:
      'Structured financial education carousels, market explainer thumbnails, and long-form YouTube editing.',
    brief:
      'Distill complex market concepts into calm, trustworthy, scannable multi-slide carousels and clear YouTube explainer packaging.',
    approach:
      'Anchored every slide in a strict Swiss grid with tabular figures, generous negative space, muted plum-slate accents, and stripped-back chart abstraction.',
    outcome:
      'Turned dense financial insights into clean visual narratives built for high saves, fast comprehension, and crisp video retention.',
    palette: [
      { name: 'Slate Plum', hex: '#281B36' },
      { name: 'Market Graphite', hex: '#121216' },
      { name: 'Lavender Wire', hex: '#9D84C7' },
      { name: 'Crisp Chalk', hex: '#F1F0F4' },
    ],
    formatSpec: '4:5 Multi-Slide · 16:9 YouTube',
  },
  {
    id: 'bombae',
    index: '05',
    collection: 'work',
    title: 'Bombae',
    subtitle: 'Packaging Design',
    sector: 'Fintech & Lifestyle',
    primaryCategory: 'Packaging Design',
    categories: ['Packaging Design', 'Instagram Posts', 'Video Editing'],
    deliverables: [
      'Product packaging and label design',
      'Single-slide static posts',
      'Short-form videos (Reels/Shorts)',
    ],
    year: '2024',
    role: 'Graphic Designer',
    aspectClass: 'aspect-[4/3.1]',
    columnDesktop: 1,
    artworkKey: 'bombae',
    shortDescription:
      'Tactile grooming packaging labels and crisp product-launch visuals for Bombae by Bombay Shaving Company.',
    brief:
      'Design modern, uncluttered label architecture and launch collateral that balances confident shelf presence with calm everyday elegance.',
    approach:
      'Worked with clean vertical dieline rhythm, brushed silver rules, muted rose-stone tones, and razor-sharp ingredient hierarchy for effortless legibility.',
    outcome:
      'Delivered cohesive physical label layouts that translated smoothly into static product posts and short-form reveal reels.',
    palette: [
      { name: 'Mineral Stone', hex: '#D8CFC8' },
      { name: 'Muted Blush', hex: '#B98C88' },
      { name: 'Anodized Slate', hex: '#232022' },
      { name: 'Paper White', hex: '#F5F2EE' },
    ],
    formatSpec: 'Print Dieline · Label Spec · 4:5 Social',
  },
  {
    id: 'high-creation-interiors',
    index: '06',
    collection: 'work',
    title: 'High Creation Interiors',
    subtitle: 'Video Editing',
    sector: 'Fintech & Lifestyle',
    primaryCategory: 'Video Editing',
    categories: ['Video Editing', 'Instagram Posts', 'Thumbnail Design'],
    deliverables: [
      'Long-form videos (YouTube)',
      'Short-form videos (Reels/Shorts)',
      'Multi-slide carousel posts',
      'Horizontal thumbnails (YouTube)',
    ],
    year: '2024',
    role: 'Video Editor & Graphic Designer',
    aspectClass: 'aspect-[3/4.2]',
    columnDesktop: 2,
    artworkKey: 'high-creation',
    shortDescription:
      'Architectural walkthrough edits, spatial storytelling carousels, and minimalist home-tour thumbnails.',
    brief:
      'Give residential interior showcases the calm, tactile pacing of an architectural film rather than loud fast-cut real estate reels.',
    approach:
      'Structured long-form room reveals around slow match cuts, clean elevation-inspired typography, warm travertine color grades, and balanced carousel floorplan grids.',
    outcome:
      'Elevated digital walkthroughs into gallery-grade visual stories mirroring the precision of bespoke interior spaces.',
    palette: [
      { name: 'Travertine', hex: '#C7BAAB' },
      { name: 'Concrete Shadow', hex: '#22211F' },
      { name: 'Raw Walnut', hex: '#6B5544' },
      { name: 'Plaster Light', hex: '#ECE7DF' },
    ],
    formatSpec: '16:9 Tours · 9:16 Reels · 4:5 Carousel',
  },
  {
    id: 'drinkfree',
    index: '07',
    collection: 'work',
    title: 'DrinkFree',
    subtitle: 'Packaging Design',
    sector: 'Fintech & Lifestyle',
    primaryCategory: 'Packaging Design',
    categories: ['Packaging Design', 'Instagram Posts'],
    deliverables: [
      'Product packaging and label design',
      'Single-slide static posts',
      'Multi-slide carousel posts',
    ],
    year: '2024',
    role: 'Graphic Designer',
    aspectClass: 'aspect-[4/3.85]',
    columnDesktop: 0,
    artworkKey: 'drinkfree',
    shortDescription:
      'Minimalist beverage label design, clean typographic packaging systems, and restrained social launches.',
    brief:
      'Create a refreshing, honest packaging system rooted in clarity and restraint rather than noisy wellness clichés.',
    approach:
      'Built modular wrap-around label proportions anchored by mineral sage fields, crisp apothecary alignment, hairline regulatory frames, and subtle botanical geometry.',
    outcome:
      'Produced print-ready packaging artwork alongside matching editorial feed templates for product education and storytelling.',
    palette: [
      { name: 'Botanical Sage', hex: '#6F8275' },
      { name: 'Bottle Moss', hex: '#1B241E' },
      { name: 'Raw Linen', hex: '#E4E2D9' },
      { name: 'Glass Mist', hex: '#A9B6AC' },
    ],
    formatSpec: 'Wrap Label · Carton · 4:5 Social',
  },
  {
    id: 'boojee-cafe',
    index: '08',
    collection: 'work',
    title: 'Boojee Cafe',
    subtitle: 'Menu Design',
    sector: 'Food & Beverage',
    primaryCategory: 'Menu Design',
    categories: ['Menu Design', 'Packaging Design', 'Instagram Posts'],
    deliverables: [
      'Cafe, restaurant, and food & beverage menus',
      'Product packaging and label design',
      'Single-slide static posts',
    ],
    year: '2025',
    role: 'Graphic Designer',
    aspectClass: 'aspect-[3/4.25]',
    columnDesktop: 1,
    artworkKey: 'boojee-cafe',
    shortDescription:
      'Editorial specialty coffee menu layouts, takeaway label marks, and warm minimal cafe identity pieces.',
    brief:
      'Design a print and digital menu system that feels tactile in the hand and effortless to scan during peak espresso bar rushes.',
    approach:
      'Organized drinks and plates into a calm two-column typographic ledger with tabular pricing, roasted espresso grounds, muted cream stock, and fine hairline dividers.',
    outcome:
      'Delivered a cohesive menu suite paired with matching bag stickers and seasonal special static posts.',
    palette: [
      { name: 'Espresso Roast', hex: '#231915' },
      { name: 'Crema Ochre', hex: '#A77B55' },
      { name: 'Unbleached Stock', hex: '#E8DFD3' },
      { name: 'Charred Bean', hex: '#120E0C' },
    ],
    formatSpec: 'Print Menu · Digital Board · Cup Label',
  },
  {
    id: 'lumos-cafe',
    index: '09',
    collection: 'work',
    title: 'Lumos Cafe',
    subtitle: 'Menu Design',
    sector: 'Food & Beverage',
    primaryCategory: 'Menu Design',
    categories: ['Menu Design', 'Instagram Posts', 'Video Editing'],
    deliverables: [
      'Cafe, restaurant, and food & beverage menus',
      'Single-slide static posts',
      'Multi-slide carousel posts',
      'Short-form videos (Reels/Shorts)',
    ],
    year: '2024',
    role: 'Graphic Designer & Video Editor',
    aspectClass: 'aspect-[4/3.5]',
    columnDesktop: 2,
    artworkKey: 'lumos-cafe',
    shortDescription:
      'Sun-washed cafe menu architecture, seasonal food & beverage cards, and atmospheric short-form Reels.',
    brief:
      'Shape a calm, luminous menu and social presence inspired by morning light, slow hospitality, and unhurried dining.',
    approach:
      'Layered soft alabaster paper blocks with warm brass-amber arcs, crisp monospace pricing columns, and gentle rhythm-edited ambiance Reels.',
    outcome:
      'Unified in-store menu design and digital storytelling into one warm, recognizable hospitality experience.',
    palette: [
      { name: 'Morning Brass', hex: '#C79F59' },
      { name: 'Shadow Olive', hex: '#26241D' },
      { name: 'Alabaster Cream', hex: '#EFECE3' },
      { name: 'Warm Clay', hex: '#8E7963' },
    ],
    formatSpec: 'Print Menu · Tasting Card · 9:16 Reels',
  },
];
