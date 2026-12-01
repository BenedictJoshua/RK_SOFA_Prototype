export type PageRoute =
  | 'home'
  | 'collections'
  | 'bespoke-customisation'
  | 'atelier-craft'
  | 'contact';

export interface SwatchOption {
  name: string;
  hex: string;
  materialGroup:
    | 'Premium PU Leather'
    | 'Bouclé & Textured Weave'
    | 'Performance Linen'
    | 'Suede & Velvet';
}

export interface SofaModel {
  id: string;
  code: string;
  suiteLabel: string;
  name: string;
  badge: string;
  category:
    | 'Modular Sectionals'
    | 'Curved Lounge'
    | 'Power Recliners'
    | 'Bar Stools & Lounge';
  materialCategory:
    | 'Premium PU Leather'
    | 'Bouclé & Textured Weave'
    | 'Performance Linen'
    | 'Suede & Velvet';
  leadTime: string;
  priceInr: number;
  priceLabel: string;
  description: string;
  dimensionsLabel: string;
  secondarySpecLabel: string;
  secondarySpecValue: string;
  defaultLengthCm: number;
  defaultDepthCm: number;
  defaultHeightCm: number;
  seatHeightCm: number;
  extraSwatchCount: number;
  swatches: SwatchOption[];
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

export interface MaterialSpecimen {
  id: string;
  title: string;
  origin: string;
  description: string;
  weight: string;
  rubTest: string;
  hex: string;
}

export interface CaseStudy {
  id: string;
  location: string;
  quote: string;
  summary: string;
  client: string;
  classification: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

export interface ShowcaseVideoItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  location: string;
  src: string;
  isCustom?: boolean;
}

export interface AtelierLocation {
  id: 'guntur' | 'vijayawada-tenali' | 'hyderabad';
  tag: string;
  name: string;
  addressLine1: string;
  addressLine2: string;
  hours: string;
  phone: string;
  phoneHref: string;
  facadeLabel: string;
  image?: string;
  fallbackImage: string;
  imageAlt?: string;
  coordinatesLabel: string;
  entranceTitle: string;
  entranceNote: string;
  featured: boolean;
}

export interface SavedSpecification {
  id: string;
  sofaId: string;
  sofaName: string;
  sofaCode: string;
  swatchName: string;
  swatchHex: string;
  lengthCm: number;
  depthCm: number;
  firmness: 'Soft Feather-Feel' | 'Medium Hybrid' | 'Firm Orthopaedic';
  plinth: 'Brushed Brass' | 'Teak Wood' | 'Matte Black Steel';
  estimatedPriceInr: number;
  savedAt: string;
}

export interface CommissionSubmission {
  reference: string;
  clientTitle: string;
  clientName: string;
  email: string;
  phone: string;
  capacity: string;
  archetype: string;
  dimensions: string;
  modality: string;
  notes: string;
  attachments: string[];
  submittedAt: string;
}

export interface SwatchTrunkOrder {
  reference: string;
  recipient: string;
  email: string;
  address: string;
  affinities: string[];
  submittedAt: string;
}
