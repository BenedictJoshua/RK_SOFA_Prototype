import type {
  AtelierLocation,
  CaseStudy,
  MaterialSpecimen,
  ShowcaseVideoItem,
  SofaModel,
} from '../types/rksofa';

export const STORE_INFO = {
  phoneRaw: '9676479555',
  phoneDisplay: '+91 96764 79555',
  phoneHref: 'tel:+919676479555',
  whatsappHref: 'https://wa.me/919676479555',
  instagramHandle: '@rk.sofasgnt',
  instagramUrl: 'https://www.instagram.com/rk.sofasgnt/',
  email: 'atelier@rksofasgnt.in',
  storeAddress:
    'Gorantla Kakani Rd, Opposite Best Price, Mangaldas Nagar, Guntur, Andhra Pradesh 522001',
  serviceRegions: 'Guntur · Vijayawada · Tenali & Surrounding Areas · Hyderabad',
} as const;

export const LOCAL_ASSETS = {
  heroSalon: '/src/assets/images/hero_milan_penthouse_sofa_1796044613201.jpg',
  atelierStitching: '/src/assets/images/atelier_craftsman_stitching_1796044614063.jpg',
  aureliaBoucle: '/src/assets/images/aurelia_ivory_boucle_sofa_1796044614793.jpg',
  kensingtonLeather: '/src/assets/images/kensington_saddle_leather_sofa_1796044614406.jpg',
  bellagioVilla: '/src/assets/images/bellagio_taupe_sectional_villa_1796044615773.jpg',
  swatchTrunk: '/src/assets/images/archival_swatch_trunk_box_1796044615786.jpg',
} as const;

export const SHOWCASE_VIDEOS: ShowcaseVideoItem[] = [
  {
    id: 'guntur-total-home',
    tag: 'Project Film 01 · Total Home Furniture',
    title: 'Guntur Premium Residence — Living, Home Theatre & Bar Room',
    subtitle:
      'Complete custom installation featuring 2 power recliners, 2-seater PU leather living suite, 4 home theatre recliners with theatre bed, and bespoke bar stools & swivel lounge chairs.',
    location: 'Guntur, Andhra Pradesh',
    src: '/assets/aistudio/Video-78293_5918f865.mp4',
  },
  {
    id: 'private-home-theatre',
    tag: 'Project Film 02 · 25th Milestone Cinema Suite',
    title: 'Private Home Theatre — Motorized Recliners & Lounge Bed',
    subtitle:
      'Custom espresso PU leather home theatre seating with brass cup holders, illuminated motorized switches, extended lounger chaise, and matching centre console table.',
    location: 'Guntur & Vijayawada Corridor',
    src: '/assets/aistudio/Video-23096_04ea12d5.mp4',
  },
  {
    id: 'four-houses-tour',
    tag: 'Project Film 03 · 4 Residence Installations',
    title: 'Tan Leather L-Shape Sectionals & Custom Colour Suites',
    subtitle:
      'Walkthrough of four commissioned homes featuring curved corner sectionals, contrast-stitched tan recliners, and tailored lounge layouts built to exact room measurements.',
    location: 'Guntur, Tenali & Hyderabad',
    src: '/assets/aistudio/Video-76174_271fbbe8.mp4',
  },
];

export const HERO_SLIDES = [
  {
    index: '01/04',
    title: 'Signature Silhouette: The Aurelia Grand Arc',
    kicker: 'Made in India · Guntur Flagship Workshop',
    image: LOCAL_ASSETS.heroSalon,
    fallback: LOCAL_ASSETS.heroSalon,
    alt: 'Minimalist luxury living room featuring a curved modular sofa upholstered in espresso velvet and warm taupe with brushed brass plinth.',
  },
  {
    index: '02/04',
    title: 'Signature Silhouette: The Deccan Tan Monolith',
    kicker: 'Custom PU & Saddle Upholstery · Made in India',
    image: LOCAL_ASSETS.kensingtonLeather,
    fallback: LOCAL_ASSETS.kensingtonLeather,
    alt: 'Low-profile rectilinear luxury sectional sofa upholstered in saddle tan leather with integrated console.',
  },
  {
    index: '03/04',
    title: 'Signature Silhouette: The Amaravati Modulare',
    kicker: 'Guntur · Vijayawada · Tenali · Hyderabad',
    image: LOCAL_ASSETS.bellagioVilla,
    fallback: LOCAL_ASSETS.bellagioVilla,
    alt: 'Expansive architectural modular sectional sofa in warm taupe boucle weave.',
  },
  {
    index: '04/04',
    title: 'Signature Silhouette: Custom Bar Stools & Curved Lounge',
    kicker: 'Bespoke Colour Palette · @rk.sofasgnt',
    image: LOCAL_ASSETS.aureliaBoucle,
    fallback: LOCAL_ASSETS.aureliaBoucle,
    alt: 'Sculptural ivory boucle curved sofa with warm brass plinth base.',
  },
];

export const HOME_FEATURED_SOFAS: SofaModel[] = [
  {
    id: 'aurelia-grande',
    code: 'Mod. RK-904',
    suiteLabel: 'Custom Curved & Swivel Lounge',
    name: 'The Aurelia Grand Arc',
    badge: 'Signature Sofa',
    category: 'Curved Lounge',
    materialCategory: 'Bouclé & Textured Weave',
    leadTime: '3–4 Wks',
    priceInr: 145000,
    priceLabel: 'From ₹1,45,000',
    description:
      'An ultra-deep organic arc silhouette built in India to soften contemporary living halls. Customisable in any colour palette, foam density, and seat depth.',
    dimensionsLabel: 'L: 340cm × D: 130cm',
    secondarySpecLabel: 'Seat H',
    secondarySpecValue: '42cm',
    defaultLengthCm: 340,
    defaultDepthCm: 130,
    defaultHeightCm: 76,
    seatHeightCm: 42,
    extraSwatchCount: 60,
    swatches: [
      { name: 'Ivory Cloud Bouclé', hex: '#E8E2D7', materialGroup: 'Bouclé & Textured Weave' },
      { name: 'Espresso Velvet', hex: '#59493B', materialGroup: 'Suede & Velvet' },
      { name: 'Warm Taupe Weave', hex: '#9E8E7D', materialGroup: 'Performance Linen' },
    ],
    image: LOCAL_ASSETS.aureliaBoucle,
    fallbackImage: LOCAL_ASSETS.aureliaBoucle,
    imageAlt: 'The Aurelia Grand Arc curved sofa in ivory boucle with a warm brass plinth base.',
  },
  {
    id: 'deccan-tan-sectional',
    code: 'Mod. RK-118',
    suiteLabel: 'L-Shape & Curved Corner Suite',
    name: 'The Deccan Tan Sectional',
    badge: 'Bespoke Best-Seller',
    category: 'Modular Sectionals',
    materialCategory: 'Premium PU Leather',
    leadTime: '3–4 Wks',
    priceInr: 165000,
    priceLabel: 'From ₹1,65,000',
    description:
      'Tailored rectilinear and curved-corner L-shape sectional with contrast double stitching, cup-holder armrest console, and seasoned Indian hardwood framing.',
    dimensionsLabel: 'L: 380cm × D: 115cm',
    secondarySpecLabel: 'Seat H',
    secondarySpecValue: '42cm',
    defaultLengthCm: 380,
    defaultDepthCm: 115,
    defaultHeightCm: 74,
    seatHeightCm: 42,
    extraSwatchCount: 55,
    swatches: [
      { name: 'Camel Saddle Tan PU', hex: '#A56A3A', materialGroup: 'Premium PU Leather' },
      { name: 'Espresso Dark Brown', hex: '#382B24', materialGroup: 'Premium PU Leather' },
      { name: 'Pebble Cream Leather', hex: '#D8CFC2', materialGroup: 'Premium PU Leather' },
    ],
    image: LOCAL_ASSETS.kensingtonLeather,
    fallbackImage: LOCAL_ASSETS.kensingtonLeather,
    imageAlt: 'The Deccan Tan Sectional upholstered in saddle tan leather with contrast stitching.',
  },
  {
    id: 'elysium-theatre-recliner',
    code: 'Mod. RK-003',
    suiteLabel: 'Motorized Home Theatre & Living',
    name: 'The Elysium Power Recliner',
    badge: 'Motorized Precision',
    category: 'Power Recliners',
    materialCategory: 'Premium PU Leather',
    leadTime: '3–5 Wks',
    priceInr: 185000,
    priceLabel: 'From ₹1,85,000',
    description:
      'Whisper-quiet motorized power recliners with illuminated USB switch consoles, brass or matte cup holders, storage armrests, and optional theatre lounge beds.',
    dimensionsLabel: 'L: 340cm × D: 105/165cm',
    secondarySpecLabel: 'Seat H',
    secondarySpecValue: '44cm',
    defaultLengthCm: 340,
    defaultDepthCm: 105,
    defaultHeightCm: 96,
    seatHeightCm: 44,
    extraSwatchCount: 48,
    swatches: [
      { name: 'Stone Beige PU Leather', hex: '#CCC5B8', materialGroup: 'Premium PU Leather' },
      { name: 'Cinema Mocha Brown', hex: '#4C3D34', materialGroup: 'Premium PU Leather' },
      { name: 'Slate Charcoal Suede', hex: '#3F4247', materialGroup: 'Suede & Velvet' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBjuJIHcFaCeqQ76CLALs3lT_P7zRRUGmwZP3Tu2_2HELyEQn3RP1PZ07uMGKGRpWLnp7MD2WEx0zwV0lSQQ1LCn62726hKvzt9g0-PGEdkS78GaQ-1jj1GBDy1_AAUeJViVRl9SDzwEp9HyS91bV6wVA9tjKZCVpsyZnO2hCzGewTpCwDJRzosoBDLzc9eV4jv3x_Vjl1FMwARCGUQu_XPYVKtTbXDj0NZhdqz20SX',
    fallbackImage: LOCAL_ASSETS.bellagioVilla,
    imageAlt: 'The Elysium Power Recliner suite with motorized extension and tailored upholstery.',
  },
];

export const BELLAGIO_SPOTLIGHT: SofaModel = {
  id: 'amaravati-modulare',
  code: 'Opus N° 01',
  suiteLabel: 'Total Home Seating Suite',
  name: 'The Amaravati Modulare',
  badge: 'Made in India Spotlight',
  category: 'Modular Sectionals',
  materialCategory: 'Bouclé & Textured Weave',
  leadTime: '3–4 Wks',
  priceInr: 155000,
  priceLabel: 'From ₹1,55,000',
  description:
    'Built to your floorplan in Guntur, The Amaravati pairs deep panoramic cushions with tailored lumbar bolsters, custom colour piping, and solid kiln-dried Indian hardwood chassis.',
  dimensionsLabel: 'L: 400cm × D: 115cm',
  secondarySpecLabel: 'Cushion Core',
  secondarySpecValue: 'High-Density HR Foam + Polyfill',
  defaultLengthCm: 400,
  defaultDepthCm: 115,
  defaultHeightCm: 78,
  seatHeightCm: 42,
  extraSwatchCount: 80,
  swatches: [
    { name: 'Warm Taupe Bouclé', hex: '#B5A18D', materialGroup: 'Bouclé & Textured Weave' },
    { name: 'Alabaster Linen', hex: '#EAE4DA', materialGroup: 'Performance Linen' },
    { name: 'Deccan Tan PU', hex: '#A56A3A', materialGroup: 'Premium PU Leather' },
  ],
  image: LOCAL_ASSETS.bellagioVilla,
  fallbackImage: LOCAL_ASSETS.bellagioVilla,
  imageAlt: 'The Amaravati Modulare custom sectional sofa in warm taupe boucle.',
};

export const COLLECTIONS_CATALOGUE: SofaModel[] = [
  {
    id: 'varenna-curved',
    code: 'Suite 01',
    suiteLabel: 'Custom Curved Sectional',
    name: 'The Varenna Curved Sectional',
    badge: 'Modular Curved',
    category: 'Curved Lounge',
    materialCategory: 'Bouclé & Textured Weave',
    leadTime: '3–4 Wks',
    priceInr: 138000,
    priceLabel: '₹1,38,000',
    description:
      'Fluid serpentine silhouette with deep lounge seating and recessed brushed brass shadow plinth. Customisable across 80+ colour palettes.',
    dimensionsLabel: 'L340 × D125 × H74 cm',
    secondarySpecLabel: 'Seat Ergonomics',
    secondarySpecValue: 'Relaxed / 42cm Height',
    defaultLengthCm: 340,
    defaultDepthCm: 125,
    defaultHeightCm: 74,
    seatHeightCm: 42,
    extraSwatchCount: 64,
    swatches: [
      { name: 'Camel Bouclé', hex: '#C9B29B', materialGroup: 'Bouclé & Textured Weave' },
      { name: 'Ivory Raw Weave', hex: '#ECE7DC', materialGroup: 'Bouclé & Textured Weave' },
      { name: 'Pebble Linen', hex: '#A7A196', materialGroup: 'Performance Linen' },
      { name: 'Espresso Velvet', hex: '#322722', materialGroup: 'Suede & Velvet' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9zKRTcW97FC_w6-XPFcgVEC6snxjZFijlwYWuIOTqVSfDINe-tkfwJUOTo-wTO4SnVd21iA8osStJFdl_oqfmKX_O3woacatlQvGvg1iFGL6c3VnvmASlIGBdvcL_ouZJXzstcJPTRQ34F-1-ozvips9cFAd4D-805cDTUwuztYNt3GNATSeq-J7NdSvRyvfnIiOTxHyJ61W5Q7PlAZq27oTzFBQDkGQoQeUIBnAK',
    fallbackImage: LOCAL_ASSETS.aureliaBoucle,
    imageAlt: 'The Varenna Curved Sectional in camel boucle above a recessed brass plinth.',
  },
  {
    id: 'sovereign-bar-stools',
    code: 'Bar Suite 02',
    suiteLabel: 'Bespoke Bar Stools & Lounge',
    name: 'The Royal Tufted Bar Stool Set',
    badge: 'Custom Bar Stools',
    category: 'Bar Stools & Lounge',
    materialCategory: 'Suede & Velvet',
    leadTime: '2–3 Wks',
    priceInr: 42000,
    priceLabel: '₹42,000 / Pair',
    description:
      'Swivel hydraulic counter & bar stools with diamond-tufted velvet backs, brushed gold or matte black pedestals, and matching curved bar-room lounge chairs.',
    dimensionsLabel: 'W52 × D54 × H95–115 cm',
    secondarySpecLabel: 'Base Finish',
    secondarySpecValue: 'Brushed Gold / Matte Black',
    defaultLengthCm: 160,
    defaultDepthCm: 95,
    defaultHeightCm: 105,
    seatHeightCm: 72,
    extraSwatchCount: 70,
    swatches: [
      { name: 'Royal Sapphire Velvet', hex: '#28405C', materialGroup: 'Suede & Velvet' },
      { name: 'Emerald Suede', hex: '#234237', materialGroup: 'Suede & Velvet' },
      { name: 'Cognac Tan PU', hex: '#A56A3A', materialGroup: 'Premium PU Leather' },
      { name: 'Champagne Ivory', hex: '#EDE7DC', materialGroup: 'Bouclé & Textured Weave' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAxC1Quy2ZMXT2y5KPbXOL5SBFvXSgjFdjyD6lf-IAhmmL814nQ8rs09lDNe3zss3MKNeUbncO7uWH04dmJTaHcH-L4D3MpxHFdbPmW6mFSzCT59KY0dKWRBVotEHkviQD8YzU3BeJZBxj3eMiPizIgDJLW4pGL7Jkn70bnPCWBhn1eS59MRhC8qHeGGYn1ZZgjAF0v9gV2GEy1D3scTCqBkAGr8JNblfjf8eU52v20',
    fallbackImage: LOCAL_ASSETS.heroSalon,
    imageAlt: 'Bespoke velvet and PU leather bar stools and lounge seating crafted in Guntur.',
  },
  {
    id: 'home-theatre-recliner',
    code: 'Cinema Suite 03',
    suiteLabel: 'Home Theatre Seating',
    name: 'The Meridian Cinema Recliner',
    badge: 'Home Theatre',
    category: 'Power Recliners',
    materialCategory: 'Premium PU Leather',
    leadTime: '3–4 Wks',
    priceInr: 175000,
    priceLabel: '₹1,75,000',
    description:
      'Engineered for private home theatres across Guntur, Vijayawada & Hyderabad. Features dual-row motorized recliners, brass cup holders, USB ports & theatre loungers.',
    dimensionsLabel: 'L310 × D105 × H102 cm',
    secondarySpecLabel: 'Recline Extension',
    secondarySpecValue: 'Max Depth 165 cm',
    defaultLengthCm: 310,
    defaultDepthCm: 105,
    defaultHeightCm: 102,
    seatHeightCm: 44,
    extraSwatchCount: 45,
    swatches: [
      { name: 'Cinema Espresso PU', hex: '#4A3931', materialGroup: 'Premium PU Leather' },
      { name: 'Caramel Tan PU', hex: '#A56A3A', materialGroup: 'Premium PU Leather' },
      { name: 'Stone Grey Leather', hex: '#88857E', materialGroup: 'Premium PU Leather' },
      { name: 'Cream Beige PU', hex: '#EAE3D5', materialGroup: 'Premium PU Leather' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1lZLj0H_t1VQX0uYTKDw9ib6pBpgv76-q6-v-Aoq9iB2Uf7h3KgldGoS9FvNP2IvcI3Y6sc50Pqxj9iPAG1ElhD-LTglDdBdDkZeKmMikzWVGZ_QXXmmzhezyrRbGxGWI2iKw_AagqAzmvb1FdA6JI2Y3BMp7itJ92hXeOE7hGW7ptXgaBQKl_JoUNo4GulYn8I-rcfNz4PFQMALPCToHsrLCeJwyAl4c9FPfh5Se',
    fallbackImage: LOCAL_ASSETS.kensingtonLeather,
    imageAlt: 'The Meridian Cinema Recliner suite in espresso leather with illuminated motorized controls.',
  },
  {
    id: 'bar-room-swivel-pod',
    code: 'Lounge Suite 04',
    suiteLabel: 'Swivel & Curved Lounge',
    name: 'The Bar-Room Swivel & Pod Pair',
    badge: 'Bar Lounge Seating',
    category: 'Bar Stools & Lounge',
    materialCategory: 'Bouclé & Textured Weave',
    leadTime: '2–3 Wks',
    priceInr: 78000,
    priceLabel: '₹78,000',
    description:
      'Architectural crescent-back swivel lounge chairs and round two-seater conversation pod tailored for private bar rooms, foyers, and upper decks.',
    dimensionsLabel: 'W160 × D95 × H74 cm',
    secondarySpecLabel: 'Base Architecture',
    secondarySpecValue: 'Matte Black / Brushed Brass',
    defaultLengthCm: 160,
    defaultDepthCm: 95,
    defaultHeightCm: 74,
    seatHeightCm: 42,
    extraSwatchCount: 50,
    swatches: [
      { name: 'Alabaster Bouclé', hex: '#EDE8DF', materialGroup: 'Bouclé & Textured Weave' },
      { name: 'Terracotta Suede', hex: '#873D26', materialGroup: 'Suede & Velvet' },
      { name: 'Oatmeal Heavy Linen', hex: '#C4B8A5', materialGroup: 'Performance Linen' },
      { name: 'Midnight Velvet', hex: '#1A2229', materialGroup: 'Suede & Velvet' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBVl34Gq1v11TkNHJ5bY7pu4vLZSfa9SlHccygz2CFqBnLopCdJBF1Aip_N5NMHtpoOuCAItDuXIng0_IeGKwCb1u8gqOa-I0TjE_skrEVNMx53P1aUVaq-bLMTc4h8rn-P7Ygf-vGPJwo_Rt3G6m1E74F9V0zJKsNSdSzPgEYpj7BkU6gn3SNfKP_yf_YN8giwjNM4zci7Yt5P2ZGtoA1tq5kJTxeeXqtXFJ9syBAu',
    fallbackImage: LOCAL_ASSETS.aureliaBoucle,
    imageAlt: 'Curved bar-room swivel lounge chairs and conversation pod.',
  },
  {
    id: 'godavari-l-shape',
    code: 'Suite 05',
    suiteLabel: 'Grand L-Shape Sectional',
    name: 'The Grand Corner L-Shape',
    badge: 'Grand Modular',
    category: 'Modular Sectionals',
    materialCategory: 'Performance Linen',
    leadTime: '3–4 Wks',
    priceInr: 148000,
    priceLabel: '₹1,48,000',
    description:
      'Expansive L-shape and U-shape living room sectional with optional quilted curved corner wedge, storage consoles, and custom neck support.',
    dimensionsLabel: 'L360 × D240 × H94 cm',
    secondarySpecLabel: 'Neck Support',
    secondarySpecValue: 'Ergonomic Adjustable Bolster',
    defaultLengthCm: 360,
    defaultDepthCm: 120,
    defaultHeightCm: 94,
    seatHeightCm: 42,
    extraSwatchCount: 68,
    swatches: [
      { name: 'Warm Mist Linen', hex: '#9FA19D', materialGroup: 'Performance Linen' },
      { name: 'Camel Tan PU', hex: '#B47946', materialGroup: 'Premium PU Leather' },
      { name: 'Charcoal Weave', hex: '#3B3B3B', materialGroup: 'Bouclé & Textured Weave' },
      { name: 'Sand Beige Weave', hex: '#BFB29E', materialGroup: 'Performance Linen' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQXCiZf3Vyj5nVi4O64l89Qp-EDrPKkcYl_yXjUW6Sz7BC_qyb8ibwppGUUn2XsutLH0g76MMORSFEXRX49sIcHDhlQ9xKOK9879Z1nfqPIDitSXWQYAG5U4kqnU7HsMSX8cjSrhVSb9XwV2IvwiM4C1n9RmgM9PQC8zDgqsOG-Idc5is5B21vYMZYkuW9rrmvYL9287nWp8ZI-suD2H6vOpYHKeT9rXeQEQmezgoc',
    fallbackImage: LOCAL_ASSETS.bellagioVilla,
    imageAlt: 'Grand Corner L-Shape sectional built for spacious living halls.',
  },
  {
    id: 'sovereign-chesterfield',
    code: 'Suite 06',
    suiteLabel: 'Tufted Classic Reimagined',
    name: 'The Sovereign Tufted Classic',
    badge: 'Hand-Tufted India',
    category: 'Curved Lounge',
    materialCategory: 'Premium PU Leather',
    leadTime: '3–4 Wks',
    priceInr: 125000,
    priceLabel: '₹1,25,000',
    description:
      'Hand-pulled diamond button tufting crafted in India with full custom colour palette options, high-resilience pocket cushioning, and solid teak legs.',
    dimensionsLabel: 'L260 × D105 × H76 cm',
    secondarySpecLabel: 'Frame Timber',
    secondarySpecValue: 'Seasoned Indian Teak',
    defaultLengthCm: 260,
    defaultDepthCm: 105,
    defaultHeightCm: 76,
    seatHeightCm: 43,
    extraSwatchCount: 40,
    swatches: [
      { name: 'Cognac Tan PU', hex: '#8F471B', materialGroup: 'Premium PU Leather' },
      { name: 'Dark Walnut Brown', hex: '#392419', materialGroup: 'Premium PU Leather' },
      { name: 'Oxblood Wine', hex: '#591B1F', materialGroup: 'Suede & Velvet' },
      { name: 'Natural Camel', hex: '#CBA474', materialGroup: 'Premium PU Leather' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDYJv8TQbkTRxmBHIr79mK12fAriySyx4pdPT1BEFcUUGyCE8rseP_HW2Iem3MD0NzmSMjTHcKgGepowAH1naB7CxkRPtJtz5q2i3x4ecig39z-MbGMIUe8QPF0LQfXtYvVnpEhT76nN79fdo_FtIj55pVEoh-SSuy5wBGxtAuMlL8HZbxlQ5uFHNVJSm6gIsn04W37TftMLci9YaCPdaIhQinS5NJXwJLcFugF_vGp',
    fallbackImage: LOCAL_ASSETS.kensingtonLeather,
    imageAlt: 'The Sovereign Tufted Classic sofa handcrafted in India.',
  },
];

export const MATERIAL_SPECIMENS: MaterialSpecimen[] = [
  {
    id: 'saddle-tan-pu',
    title: 'Premium Camel & Mocha PU Leather',
    origin: 'Made in India · Guntur Atelier',
    description:
      'Rich, breathable architectural PU leather engineered for tropical Indian climates. Resists cracking, wipes clean effortlessly, and supports contrast double stitching.',
    weight: '720g/m²',
    rubTest: '80,000+ Martindale',
    hex: '#A56A3A',
  },
  {
    id: 'ivory-boucle',
    title: 'Soft Textured Bouclé Weave',
    origin: 'Custom Dye Palette',
    description:
      'Tactile multi-loop bouclé fabric available in ivory, cream, warm taupe, and 60+ bespoke shades for curved living room sofas and lounge pods.',
    weight: '680g/m²',
    rubTest: '55,000 Martindale',
    hex: '#E5DFD5',
  },
  {
    id: 'royal-velvet',
    title: 'Plush Bar Stool & Lounge Velvet',
    origin: 'Stain-Shield Finish',
    description:
      'High-pile performance velvet tailored for tufted bar stools, dining chairs, and statement living pieces with luminous depth.',
    weight: '790g/m²',
    rubTest: '90,000 Martindale',
    hex: '#28405C',
  },
  {
    id: 'slate-linen',
    title: 'Breathable Woven Linen Blend',
    origin: 'All-Season Comfort',
    description:
      'Crisp heavyweight woven linen blend that keeps seating cool throughout Andhra & Telangana summers while maintaining sharp tailored lines.',
    weight: '580g/m²',
    rubTest: '50,000 Martindale',
    hex: '#8F8D88',
  },
  {
    id: 'brushed-gold-steel',
    title: 'Brushed Brass & Matte Black Bases',
    origin: 'Heavy-Gauge Indian Metalwork',
    description:
      'Custom hydraulic pedestals for bar stools, curved steel leg brackets, and recessed shadow plinths finished in PVD gold or powder-coated black.',
    weight: 'Heavy-Duty Steel',
    rubTest: 'Anti-Rust PVD Coated',
    hex: '#A38A62',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'guntur-total-home',
    location: 'Guntur, Andhra Pradesh',
    quote:
      '“Our entire residence—from living room power recliners to the 4-seat home theatre and bar stools—was customised to exact room sizes.”',
    summary:
      'Complete home furniture project in Guntur featuring two power recliners, a custom 2-seater in beige PU leather, a 4-recliner home theatre with theatre bed, and tufted bar room seating.',
    client: 'Guntur Private Residence',
    classification: 'Total Home Project',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBwnvOz1vtdp1o7MK5bjNi8mkjffGSGt2ZPsVl_pW6htQg3Qv4FfHG3_q2hDMyJHrFl6ANQ4QVM3f99TtENsoPkWe65efEIRx-Jou6ltTl2YCJZkf4NsE1Pt5SBcz98FpvSVZoD0w0M6su-uph_MruE_US3Hcd1A5lf0AiYR-AaVUHsRZlTYwbU8y5K7-V-vw5ybBM_IWHwSONFh-xPwSSo2A6KPp1DkQ7heK9mJlKY',
    fallbackImage: LOCAL_ASSETS.heroSalon,
    imageAlt: 'Custom living room and home theatre installation in Guntur.',
  },
  {
    id: 'vijayawada-villa',
    location: 'Vijayawada & Tenali',
    quote:
      '“The curved corner L-shape sofa and matching bar stools fit our floorplan down to the centimetre. Exceptional finish quality.”',
    summary:
      'Bespoke camel-tan L-shape sectional with diamond-quilted corner wedge, integrated cup holders, and custom velvet bar stools delivered and installed on site.',
    client: 'Vijayawada Duplex Villa',
    classification: 'Living & Bar Suite',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCe6KVLp4I5D-CK8A931YGZnrcqshQD5orduxJdDRwLbWNzKaWyZT4DeR9Cz_NC74oYvnpdgIkGnpf72tjGaDu4WgAvbP45rsORg8jzq1CTw4wQysUGkBnDeJgfxgAmg6rq7VPS6EGoMeO_1M7M2LzqDqm1ghAK6LLIQ1ot5-JdSOsEF9Ka9ecu6eraIlLZPd3MTNShAj01qKigjh39AuuDP69LOTrKdwR0XfDJ9AH2',
    fallbackImage: LOCAL_ASSETS.kensingtonLeather,
    imageAlt: 'Tan leather L-shape sectional sofa installed in Vijayawada.',
  },
  {
    id: 'hyderabad-home-theatre',
    location: 'Hyderabad, Telangana',
    quote:
      '“From selecting our exact colour palette to installing the 8-seater motorized cinema room, RK Sofas delivered beyond expectations.”',
    summary:
      'Custom private home theatre installation in Hyderabad featuring dual-row espresso power recliners, glowing brass cup-holder consoles, and matching upholstered centre table.',
    client: 'Jubilee Hills Residence',
    classification: 'Home Theatre & Lounge',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuALtfXCL4Y0i0lTqKo_lL_LjYy1OZ1W6O9F_2mR_O2jJK7qT0jPuPKr9C5JgMpio3aR-KYd-fgXDSIeTD9o1SqLPrFUA1kkUa92Ca0CmU8tttZRgMFVIVQ9rkmVAcEpXPnQFpTAB_soDb9dEQL9sDWJFlF-9dWKuweWly6-uYRy0XK1XHNyj8B2ojvbfWEXtIwpHpGWownh59lrdtyQxFt3GwwEO8xRM4415a7e5K9C',
    fallbackImage: LOCAL_ASSETS.bellagioVilla,
    imageAlt: 'Custom home theatre recliner room installed in Hyderabad.',
  },
];

export const ATELIER_LOCATIONS: AtelierLocation[] = [
  {
    id: 'guntur',
    tag: 'FLAGSHIP STORE & CUSTOM WORKSHOP',
    name: 'Guntur Flagship Showroom',
    addressLine1: 'Gorantla Kakani Rd, Opposite Best Price, Mangaldas Nagar',
    addressLine2: 'Guntur, Andhra Pradesh 522001, India',
    hours: 'MON – SUN: 10:00 – 20:30 IST | PRIVATE CONSULTATIONS DAILY',
    phone: '9676479555',
    phoneHref: 'tel:+919676479555',
    facadeLabel: 'Gorantla Kakani Rd · Opp. Best Price',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBURxickmoEyJdMibozPmLptO6FKOfhly_rItPUtaUIcAqrn2oohYWl56wIxplthENLf1AC1OGQ6NwcoCszZQ6Qmm-xfAEVoCfCg_20W2cE2dDC_6G2Pfy6-X_Ejvm32OMrtHOZeD_PsrCbNWgZNHe1YbyNpCvaIrEuaFIcjo-MBsuxnODLPpq-68znHLCEE1OdBQk5WqCp6zp0C067KZSMEoSaszo3zI-QTONOeIZ-',
    fallbackImage: LOCAL_ASSETS.atelierStitching,
    imageAlt: 'RK SOFAS Flagship Showroom at Gorantla Kakani Rd, Guntur.',
    coordinatesLabel: 'Guntur Store Coordinates · 16.3324° N, 80.4271° E',
    entranceTitle: 'Opposite Best Price, Mangaldas Nagar',
    entranceNote:
      'Located on Gorantla Kakani Road. Direct parking available at store frontage. Call 9676479555 for site measurement visits.',
    featured: true,
  },
  {
    id: 'vijayawada-tenali',
    tag: 'DIRECT REGIONAL COVERAGE',
    name: 'Vijayawada, Tenali & Amaravati',
    addressLine1: 'On-Site Home Measurement & Swatch Consultation',
    addressLine2: 'Serving Vijayawada, Tenali, Mangalagiri & Surrounding Towns',
    hours: 'SITE VISITS BY APPOINTMENT · CALL 9676479555',
    phone: '9676479555',
    phoneHref: 'tel:+919676479555',
    facadeLabel: 'On-Site Regional Service',
    fallbackImage: LOCAL_ASSETS.kensingtonLeather,
    coordinatesLabel: 'Vijayawada & Tenali Service Corridor · Andhra Pradesh',
    entranceTitle: 'Doorstep Measurement & Swatch Books',
    entranceNote:
      'Our Guntur craft team brings full PU leather, fabric, and bar-stool colour shade cards directly to your home.',
    featured: false,
  },
  {
    id: 'hyderabad',
    tag: 'EXTENDED PROJECT COVERAGE',
    name: 'Hyderabad Custom Commissions',
    addressLine1: 'Turnkey Living, Home Theatre & Bar Room Projects',
    addressLine2: 'Serving Hyderabad & Surrounding Residential Estates',
    hours: 'BY PRIOR APPOINTMENT · CALL 9676479555',
    phone: '9676479555',
    phoneHref: 'tel:+919676479555',
    facadeLabel: 'Hyderabad Project Delivery',
    fallbackImage: LOCAL_ASSETS.bellagioVilla,
    coordinatesLabel: 'Hyderabad Extended Service Area · Telangana',
    entranceTitle: 'Dedicated Project Delivery & Setup',
    entranceNote:
      'Full delivery and installation from our Guntur workshop for custom residential and home theatre orders in Hyderabad.',
    featured: false,
  },
];

export const BESPOKE_FAQS = [
  {
    question: 'Which cities and regions do you deliver and operate in?',
    answer:
      'We operate exclusively across Guntur, Vijayawada, Tenali, and surrounding areas in Andhra Pradesh, and extend up to Hyderabad for bespoke residential and home theatre commissions. Every piece is Made in India at our Guntur workshop.',
  },
  {
    question: 'What furniture pieces and customisations do you offer?',
    answer:
      'We custom-build living room sofas, curved and L-shape sectionals, motorized home theatre recliners, theatre beds, custom bar stools, swivel lounge chairs, and dining suites. Every dimension, cushion firmness, stitching style, cup holder, and colour palette can be tailored to your room.',
  },
  {
    question: 'How long does a custom sofa or bar stool order take?',
    answer:
      'Because every frame is built Made in India to your exact room measurements and colour shade selection, typical completion and installation takes 3 to 4 weeks from measurement sign-off.',
  },
  {
    question: 'Can I choose my own colour palette and upholstery material?',
    answer:
      'Yes. We carry hundreds of shade books spanning premium PU leather, textured bouclé, stain-shield velvet, suede, and woven linen—plus matte black, chrome, or brushed brass bases for sofas and bar stools.',
  },
];

export const MAP_FALLBACK_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuADarU3zVqVeIBSG2JhEtA5x8MxfpXs6oIQ0dvWqdqPbE2QKZ2FMXstAoiKeax-EebgvKwkV763EcE3zfGqWzBYhQARO-T5AbJaO8u1X_Fr_k6u4w6ngwic8vbL4EJY5v3R1ekp4vXowmTfqNc1l7i9tHCIZYWSzLTbobK6CKD_5XvHFZr5WFnwiVd8auBIOxTjdd5qwULXZp0Lqg3DOGbfxt0ELEZNRtWj2nFIOJPC';
