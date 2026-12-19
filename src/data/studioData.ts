export const STUDIO_MEDIA = {
  logo: '/assets/aistudio/1795589774408_2__1__030bf28a.png',
  heroBanner: '/assets/aistudio/27f84f3f-30a1-48ff-9563-04a88fcdf9ec_57ceeacf.png',
  // 12 unique upright user-uploaded studio & tattoo photographs
  elderPortrait: '/assets/aistudio/unnamed_5cdafd28.webp',
  motherPortrait: '/assets/aistudio/unnamed_846b5e25.jpg',
  tribalSleeve: '/assets/aistudio/unnamed__1__dfd912d1.jpg',
  storefront: '/assets/aistudio/unnamed__3__c99d9f1f.jpg',
  phoenixBack: '/assets/aistudio/unnamed__4__35ae368d.jpg',
  initialS: '/assets/aistudio/unnamed__6__1906099c.jpg',
  eagleRooster: '/assets/aistudio/unnamed__7__453c2bb9.jpg',
  neckCompass: '/assets/aistudio/unnamed__8__b900eb3a.jpg',
  amberWolf: '/assets/aistudio/unnamed__9__279f61dc.jpg',
  animeKatana: '/assets/aistudio/unnamed__10__a29426d8.jpg',
  momScript: '/assets/aistudio/unnamed__11__daa702cb.jpg',
  koiYinYang: '/assets/aistudio/unnamed__13__eb6be75e.jpg',
} as const;

export const STUDIO_INFO = {
  name: 'SAI TATOO',
  studioTitle: 'Sai Tattoo Studio',
  founder: 'Praveen Kumar',
  experience: '2 Years',
  businessType: 'Tattoo Studio & Textile',
  specialty: 'All Types of Tattoo',
  tagline: 'Art is permanent. Make it personal.',
  area: 'Babusapalaya, Bengaluru, Karnataka, India',
  phoneDisplay: '+91 63616 76235',
  phoneHref: 'tel:+916361676235',
  whatsappNumber: '916361676235',
  instagramHandle: '@saitatoo.bengaluru',
  instagramUrl: 'https://www.instagram.com/',
  mapsSearchQuery: 'Sri Sai Tattoo Babusapalaya Bengaluru Karnataka India',
} as const;

export interface HeroShowcaseItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  aspectClass: string;
  objectPosition: string;
}

export const HERO_SHOWCASE: HeroShowcaseItem[] = [
  {
    id: 'hero-elder',
    image: STUDIO_MEDIA.elderPortrait,
    alt: 'Realistic portrait tattoo of a heritage elder in a turban at SAI TATOO',
    title: 'Portrait Realism',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 35%',
  },
  {
    id: 'hero-phoenix',
    image: STUDIO_MEDIA.phoenixBack,
    alt: 'Black and crimson rising phoenix full back tattoo at SAI TATOO',
    title: 'Rising Phoenix',
    aspectClass: 'aspect-square',
    objectPosition: '50% 42%',
  },
  {
    id: 'hero-wolf',
    image: STUDIO_MEDIA.amberWolf,
    alt: 'Amber-eyed wolf forearm tattoo with smoke shading at SAI TATOO',
    title: 'Amber-Eyed Wolf',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 38%',
  },
  {
    id: 'hero-sleeve',
    image: STUDIO_MEDIA.tribalSleeve,
    alt: 'Bold tribal Polynesian geometric full sleeve tattoo at SAI TATOO',
    title: 'Tribal Full Sleeve',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 35%',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  categoryFilter: GalleryCategory;
  shortDescription: string;
  detailedDescription: string;
  placementIdeas: string;
  typicalSessions: string;
  highlights: string[];
  image: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  filter?: string;
}

export const TATTOO_SERVICES: ServiceItem[] = [
  {
    id: 'portrait-tattoos',
    index: '01',
    title: 'Portrait Tattoos',
    categoryFilter: 'Portrait',
    shortDescription:
      'Detailed portrait tattoos capturing realistic facial expressions and emotions.',
    detailedDescription:
      'Every portrait is drafted with exacting attention to bone structure, catchlights, and subtle tonal transitions. Whether honouring a loved one or immortalising an icon, we translate emotion faithfully onto skin.',
    placementIdeas: 'Forearm, chest, upper arm, calf, or shoulder blade',
    typicalSessions: '1–2 focused sessions',
    highlights: [
      'Fine micro-shading for natural skin depth',
      'Custom reference composition and contrast balancing',
      'Seamless soft edges integrated to body contours',
    ],
    image: STUDIO_MEDIA.elderPortrait,
    alt: 'Detailed portrait tattoo of a turbaned elder with red tilak on forearm at SAI TATOO',
    objectPosition: '50% 35%',
    scale: 1,
  },
  {
    id: 'realism-tattoos',
    index: '02',
    title: 'Realism Tattoos',
    categoryFilter: 'Realism',
    shortDescription:
      'Highly detailed artwork with realistic depth, shading and textures.',
    detailedDescription:
      'Built through layered washes and directional highlight work, our realism pieces evoke three-dimensional form—capturing wildlife expression, smoke textures, and expressive portrait features.',
    placementIdeas: 'Forearm, bicep, thigh, back piece, or shoulder cap',
    typicalSessions: '1–3 dedicated sessions',
    highlights: [
      'Rich chiaroscuro lighting and tonal gradation',
      'Organic texture fidelity built layer by layer',
      'Photographic composition tailored to anatomical flow',
    ],
    image: STUDIO_MEDIA.amberWolf,
    alt: 'Amber-eyed wolf realism forearm tattoo with smoke and flame flow',
    objectPosition: '50% 36%',
    scale: 1,
  },
  {
    id: 'black-and-grey',
    index: '03',
    title: 'Black & Grey Tattoos',
    categoryFilter: 'Black & Grey',
    shortDescription:
      'Classic black and grey tattoo artistry with beautiful contrast and fine detailing.',
    detailedDescription:
      'Timeless monochrome tattooing relying on pure contrast, velvety grey washes, and deliberate negative space so every piece ages gracefully and reads clearly from across the room.',
    placementIdeas: 'Forearm, sleeve, neck, shoulder, or leg',
    typicalSessions: '1–2 sessions depending on scale',
    highlights: [
      'Velvet smooth gradient transitions and deep blacks',
      'Balanced negative space for lasting visual clarity',
      'Versatile aesthetic suited for solo pieces or multi-part projects',
    ],
    image: STUDIO_MEDIA.koiYinYang,
    alt: 'Fine-line black and grey yin-yang koi fish forearm tattoo',
    objectPosition: '50% 42%',
    scale: 1,
  },
  {
    id: 'color-tattoos',
    index: '04',
    title: 'Color Tattoos',
    categoryFilter: 'Colour',
    shortDescription:
      'Vibrant, expressive and colourful tattoo designs.',
    detailedDescription:
      'Harmoniously saturated accents paired with disciplined dark foundations—from bold crimson phoenix plumage and solar halos to striking illustrative highlights that stay grounded and vivid.',
    placementIdeas: 'Full back, forearm, outer calf, upper arm, or shoulder',
    typicalSessions: '1–3 sessions for layered saturation',
    highlights: [
      'Curated colour palettes harmonised to your skin tone',
      'Crisp contrast foundations so pigments stay vivid',
      'Mythological, wildlife, anime, and illustrative work',
    ],
    image: STUDIO_MEDIA.phoenixBack,
    alt: 'Black and crimson rising phoenix full back tattoo with red sun halo',
    objectPosition: '50% 44%',
    scale: 1,
  },
  {
    id: 'sleeve-tattoos',
    index: '05',
    title: 'Sleeve Tattoos',
    categoryFilter: 'Sleeve',
    shortDescription:
      'Complete sleeve compositions with carefully connected artistic elements.',
    detailedDescription:
      'Conceived as a single cohesive artwork wrapping naturally around the arm or leg. Every band, geometric motif, and tonal shift is mapped to your anatomy before the first line.',
    placementIdeas: 'Half sleeve, three-quarter sleeve, or full arm & leg sleeve',
    typicalSessions: '3–6 curated sessions',
    highlights: [
      'Full wrap-around flow mapping before tattooing begins',
      'Unified rhythm and boldness across all sleeve elements',
      'Seamless multi-session progression and refinement',
    ],
    image: STUDIO_MEDIA.tribalSleeve,
    alt: 'Full-arm tribal Polynesian geometric blackwork sleeve tattoo',
    objectPosition: '50% 35%',
    scale: 1,
  },
  {
    id: 'custom-piercing',
    index: '06',
    title: 'Custom Tattoos & Piercing',
    categoryFilter: 'Custom Designs',
    shortDescription:
      'Unique personalised tattoo designs and professional piercing services.',
    detailedDescription:
      'Collaborate directly with our artists to shape bespoke compass symbols, anime compositions, fine-line initials, and meaningful script tributes alongside considered piercing appointments.',
    placementIdeas: 'Neck, wrist, forearm, collarbone, and curated placements',
    typicalSessions: 'Single session or bespoke multi-stage plan',
    highlights: [
      'One-of-one concepts drawn exclusively for each client',
      'Compass emblems, meaningful script, initials, and anime art',
      'Dedicated consultations and curated placement styling',
    ],
    image: STUDIO_MEDIA.animeKatana,
    alt: 'Custom anime katana, straw hat, and scarf forearm tattoo at SAI TATOO',
    objectPosition: '50% 48%',
    scale: 1,
  },
];

export type GalleryCategory =
  | 'All Tattoos'
  | 'Portrait'
  | 'Realism'
  | 'Black & Grey'
  | 'Colour'
  | 'Sleeve'
  | 'Custom Designs';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Tattoos',
  'Portrait',
  'Realism',
  'Black & Grey',
  'Colour',
  'Sleeve',
  'Custom Designs',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Tattoos'>;
  placement: string;
  technique: string;
  sessions: string;
  description: string;
  image: string;
  alt: string;
  aspectClass: string;
  objectPosition: string;
  scale?: number;
  filter?: string;
}

export const PORTFOLIO_ITEMS: GalleryItem[] = [
  {
    id: 'pf-01',
    title: 'Heritage Elder Portrait',
    category: 'Portrait',
    placement: 'Forearm',
    technique: 'Black & Grey Portrait with Red Accent',
    sessions: '2 Sessions',
    description:
      'Expressive realism portrait honouring a turbaned elder with finely sculpted wrinkles, crisp eye highlights, and a striking crimson tilak accent.',
    image: STUDIO_MEDIA.elderPortrait,
    alt: 'Realistic portrait tattoo of a turbaned elder with red tilak on forearm',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 34%',
    scale: 1,
  },
  {
    id: 'pf-02',
    title: 'Rising Phoenix Back Piece',
    category: 'Colour',
    placement: 'Full Upper Back',
    technique: 'Black & Crimson Illustrative Work',
    sessions: '3 Sessions',
    description:
      'Sweeping symmetrical phoenix wings spanning shoulder to shoulder around a blazing crimson sun halo with cascading ember feathers.',
    image: STUDIO_MEDIA.phoenixBack,
    alt: 'Black and crimson rising phoenix tattoo across full upper back',
    aspectClass: 'aspect-square',
    objectPosition: '50% 42%',
    scale: 1,
  },
  {
    id: 'pf-03',
    title: 'Tribal Polynesian Full Sleeve',
    category: 'Sleeve',
    placement: 'Full Arm & Shoulder',
    technique: 'Geometric Blackwork Sleeve',
    sessions: '4 Sessions',
    description:
      'Bold shoulder-to-wrist blackwork sleeve weaving woven chevron bands, sunburst geometry, and balanced negative space along the arm contours.',
    image: STUDIO_MEDIA.tribalSleeve,
    alt: 'Bold tribal Polynesian geometric full arm sleeve tattoo',
    aspectClass: 'aspect-[3/5]',
    objectPosition: '50% 36%',
    scale: 1,
  },
  {
    id: 'pf-04',
    title: 'Amber-Eyed Wolf',
    category: 'Realism',
    placement: 'Forearm',
    technique: 'Textured Realism & Spot Colour',
    sessions: '2 Sessions',
    description:
      'Dynamic wolf emerging through swirling smoke lines with intense amber eyes and a deep crimson blossom anchored at the wrist.',
    image: STUDIO_MEDIA.amberWolf,
    alt: 'Amber-eyed wolf forearm tattoo with smoke textures and crimson flower accent',
    aspectClass: 'aspect-[3/5]',
    objectPosition: '50% 40%',
    scale: 1,
  },
  {
    id: 'pf-05',
    title: 'Maternal Tribute Portrait',
    category: 'Portrait',
    placement: 'Left Chest',
    technique: 'Portrait Realism & Script',
    sessions: '2 Sessions',
    description:
      'Heartfelt chest portrait capturing a warm smile, braided hair texture, subtle red bindi, and personalised name script underneath.',
    image: STUDIO_MEDIA.motherPortrait,
    alt: 'Chest portrait tattoo of a mother with name lettering beneath',
    aspectClass: 'aspect-[4/5]',
    objectPosition: '50% 48%',
    scale: 1,
  },
  {
    id: 'pf-06',
    title: 'Yin-Yang Koi Circle',
    category: 'Black & Grey',
    placement: 'Forearm',
    technique: 'Fine-Line Blackwork',
    sessions: '1 Session',
    description:
      'Graceful twin koi fish circling in yin-yang harmony framed by delicate lotus blossoms and flowing fin linework.',
    image: STUDIO_MEDIA.koiYinYang,
    alt: 'Fine-line black and grey yin-yang koi fish tattoo on forearm',
    aspectClass: 'aspect-[3/5]',
    objectPosition: '50% 42%',
    scale: 1,
  },
  {
    id: 'pf-07',
    title: 'Crossed Katana & Hat Piece',
    category: 'Custom Designs',
    placement: 'Forearm',
    technique: 'Custom Anime Black & Red',
    sessions: '2 Sessions',
    description:
      'Custom fan-inspired forearm collage uniting crossed katanas, drifting smoke ribbons, straw hat silhouette, and a bold crimson scarf accent.',
    image: STUDIO_MEDIA.animeKatana,
    alt: 'Custom anime katana, straw hat, and red scarf forearm tattoo',
    aspectClass: 'aspect-[3/5]',
    objectPosition: '50% 48%',
    scale: 1,
  },
  {
    id: 'pf-08',
    title: 'Eagle & Rooster Forearm',
    category: 'Colour',
    placement: 'Forearm',
    technique: 'Illustrative Black & Red',
    sessions: '2 Sessions',
    description:
      'Striking pairing of a soaring blackwork eagle above a finely patterned rooster highlighted with vivid crimson plumage accents.',
    image: STUDIO_MEDIA.eagleRooster,
    alt: 'Eagle and patterned rooster forearm tattoo with red accents',
    aspectClass: 'aspect-square',
    objectPosition: '50% 48%',
    scale: 1,
  },
  {
    id: 'pf-09',
    title: 'Compass Rose Neck Emblem',
    category: 'Black & Grey',
    placement: 'Side Neck',
    technique: 'Precision Blackwork',
    sessions: '1 Session',
    description:
      'Clean eight-point directional compass star balanced inside an open black ring behind the ear for crisp minimal impact.',
    image: STUDIO_MEDIA.neckCompass,
    alt: 'Minimalist black compass rose tattoo on side of neck',
    aspectClass: 'aspect-[3/5]',
    objectPosition: '50% 48%',
    scale: 1,
  },
  {
    id: 'pf-10',
    title: "Mom Dedication Script",
    category: 'Custom Designs',
    placement: 'Side Neck',
    technique: 'Fine Script & Micro Heart',
    sessions: '1 Session',
    description:
      'Personal lettering tribute reading "Best Queen of My Life — It\'s My Mom" finished with a tiny crimson heart accent.',
    image: STUDIO_MEDIA.momScript,
    alt: 'Dedication script tattoo for mom with small red heart on side neck',
    aspectClass: 'aspect-[3/5]',
    objectPosition: '50% 44%',
    scale: 1,
  },
  {
    id: 'pf-11',
    title: 'Classic S Initial & Heart',
    category: 'Custom Designs',
    placement: 'Inner Forearm',
    technique: 'Fine-Line & Solid Fill',
    sessions: '1 Session',
    description:
      'Serif monogram "S" filled cleanly in deep black paired beneath an open fine-line heart outline for timeless personal simplicity.',
    image: STUDIO_MEDIA.initialS,
    alt: 'Classic serif S initial and outline heart tattoo on forearm',
    aspectClass: 'aspect-[3/5]',
    objectPosition: '50% 52%',
    scale: 1,
  },
  {
    id: 'pf-12',
    title: 'SAI Tattoo Studio Front',
    category: 'Realism',
    placement: 'Babusapalaya, Bengaluru',
    technique: 'Studio Landmark',
    sessions: 'Walk-ins & Bookings',
    description:
      'Exterior view of our Babusapalaya studio welcoming clients for custom consultations, realistic portraiture, sleeves, and fine-line work.',
    image: STUDIO_MEDIA.storefront,
    alt: 'SAI Tattoo Studio storefront signage in Babusapalaya Bengaluru',
    aspectClass: 'aspect-[4/5]',
    objectPosition: '50% 46%',
    scale: 1,
  },
];

export interface ArtistDiscipline {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  recommendedService: string;
  image: string;
  alt: string;
  objectPosition: string;
  scale?: number;
  filter?: string;
}

export const ARTIST_DISCIPLINES: ArtistDiscipline[] = [
  {
    id: 'realism-desk',
    name: 'Realism & Portrait Chair',
    role: 'Senior Realism Specialist',
    specialty: 'Portraits · Wildlife · Chiaroscuro',
    bio: 'Dedicated to faithful emotional portraiture, textured wildlife work, and balanced light-and-shadow composition tailored carefully to natural skin contours.',
    recommendedService: 'Portrait Tattoos',
    image: STUDIO_MEDIA.elderPortrait,
    alt: 'Heritage elder portrait tattoo executed at the realism and portrait chair',
    objectPosition: '50% 35%',
    scale: 1,
  },
  {
    id: 'sleeve-desk',
    name: 'Black & Grey Sleeve Desk',
    role: 'Sleeve & Blackwork Artist',
    specialty: 'Full Sleeves · Tribal Geometry · Koi',
    bio: 'Focused on multi-session anatomical sleeves where bold geometric rhythms, fine-line flow, and timeless monochrome patterns connect seamlessly.',
    recommendedService: 'Sleeve Tattoos',
    image: STUDIO_MEDIA.tribalSleeve,
    alt: 'Completed tribal Polynesian geometric full arm sleeve artwork',
    objectPosition: '50% 36%',
    scale: 1,
  },
  {
    id: 'custom-desk',
    name: 'Custom & Color Studio',
    role: 'Custom Design & Color Artist',
    specialty: 'Phoenix Back Pieces · Anime · Script',
    bio: 'Crafting expressive crimson-accented back pieces, bespoke anime concepts, meaningful dedications, and crisp minimalist symbols from personal stories.',
    recommendedService: 'Color Tattoos',
    image: STUDIO_MEDIA.phoenixBack,
    alt: 'Rising black and crimson phoenix full back piece tattoo artwork',
    objectPosition: '50% 42%',
    scale: 1,
  },
];

export interface BenefitItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_BENEFITS: BenefitItem[] = [
  {
    id: 'artistry',
    index: '01',
    title: 'Professional Tattoo Artistry',
    description:
      'Disciplined technique across portrait, realism, monochrome, color, and full-sleeve work executed with patience and precision.',
  },
  {
    id: 'customised',
    index: '02',
    title: 'Customised Tattoo Designs',
    description:
      'Every concept begins as a personal conversation—shaped around your story, placement, and preferred artistic style.',
  },
  {
    id: 'finishing',
    index: '03',
    title: 'Detailed Artistic Finishing',
    description:
      'Careful attention to line weight, smooth tonal transitions, balanced contrast, and cohesive placement edges.',
  },
  {
    id: 'experience',
    index: '04',
    title: 'Personalised Customer Experience',
    description:
      'Calm, unhurried studio consultations from initial concept discussion through your final finished artwork.',
  },
];

export interface BusinessHour {
  day: string;
  hours: string;
  closed?: boolean;
}

export const DEFAULT_BUSINESS_HOURS: BusinessHour[] = [
  { day: 'Monday', hours: '11:00 AM – 9:00 PM' },
  { day: 'Tuesday', hours: '11:00 AM – 9:00 PM' },
  { day: 'Wednesday', hours: '11:00 AM – 9:00 PM' },
  { day: 'Thursday', hours: '11:00 AM – 9:00 PM' },
  { day: 'Friday', hours: '11:00 AM – 9:00 PM' },
  { day: 'Saturday', hours: '10:30 AM – 9:30 PM' },
  { day: 'Sunday', hours: 'By Appointment / 11:00 AM – 8:00 PM' },
];
