import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Compass,
  Film,
  Instagram,
  Lock,
  MapPin,
  Package,
  Plus,
  Ruler,
  ShieldCheck,
  SlidersHorizontal,
  Upload,
  Verified,
} from 'lucide-react';
import {
  CASE_STUDIES,
  HERO_SLIDES,
  HOME_FEATURED_SOFAS,
  LOCAL_ASSETS,
  MATERIAL_SPECIMENS,
  SHOWCASE_VIDEOS,
  STORE_INFO,
} from '../data/catalog';
import type {
  PageRoute,
  ShowcaseVideoItem,
  SofaModel,
  SwatchOption,
} from '../types/rksofa';
import type { EditorialModalMode } from './EditorialModal';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenConfigurator: (sofa: SofaModel, swatch?: SwatchOption) => void;
  onOpenEditorialModal: (mode: EditorialModalMode) => void;
}

const HOME_FILTER_CATEGORIES = [
  'All Masterpieces',
  'Modular Sectionals',
  'Curved Lounge',
  'Power Recliners',
] as const;

export function HomeView({
  onNavigate,
  onOpenConfigurator,
  onOpenEditorialModal,
}: HomeViewProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeCategory, setActiveCategory] =
    useState<(typeof HOME_FILTER_CATEGORIES)[number]>('All Masterpieces');
  const [selectedSwatches, setSelectedSwatches] = useState<
    Record<string, SwatchOption>
  >({});
  const [activeSpecimenId, setActiveSpecimenId] = useState(
    MATERIAL_SPECIMENS[0].id
  );

  // Project Video Studio state (replaces Alchemy of RK Atelier)
  const [videos, setVideos] = useState<ShowcaseVideoItem[]>(SHOWCASE_VIDEOS);
  const [activeVideoId, setActiveVideoId] = useState<string>(
    SHOWCASE_VIDEOS[0].id
  );
  const [customVideoTitle, setCustomVideoTitle] = useState('');
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [showPlaceVideoBox, setShowPlaceVideoBox] = useState(false);
  const videoFileInputRef = useRef<HTMLInputElement | null>(null);

  const currentHero = HERO_SLIDES[heroIndex];
  const activeSpecimen =
    MATERIAL_SPECIMENS.find((m) => m.id === activeSpecimenId) ??
    MATERIAL_SPECIMENS[0];
  const activeVideo =
    videos.find((v) => v.id === activeVideoId) ?? videos[0];

  const filteredSofas =
    activeCategory === 'All Masterpieces'
      ? HOME_FEATURED_SOFAS
      : HOME_FEATURED_SOFAS.filter((s) => s.category === activeCategory);

  const cycleHero = (delta: number) => {
    setHeroIndex(
      (prev) => (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleVideoFileUpload = (file: File | undefined) => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const newId = `custom-${Date.now()}`;
    const newItem: ShowcaseVideoItem = {
      id: newId,
      tag: 'Placed Custom Video',
      title: customVideoTitle.trim() || file.name.replace(/\.[^/.]+$/, ''),
      subtitle:
        'Custom project video placed directly in the RK SOFAS showcase.',
      location: 'Guntur · Vijayawada · Hyderabad',
      src: objectUrl,
      isCustom: true,
    };
    setVideos((prev) => [...prev, newItem]);
    setActiveVideoId(newId);
    setCustomVideoTitle('');
    setShowPlaceVideoBox(false);
  };

  const handlePlaceVideoUrl = () => {
    if (!customVideoUrl.trim()) return;
    const newId = `custom-url-${Date.now()}`;
    const newItem: ShowcaseVideoItem = {
      id: newId,
      tag: 'Placed Custom Video',
      title: customVideoTitle.trim() || 'Custom Showroom Project Video',
      subtitle: 'Custom video URL placed directly in the RK SOFAS showcase.',
      location: 'Guntur · Vijayawada · Hyderabad',
      src: customVideoUrl.trim(),
      isCustom: true,
    };
    setVideos((prev) => [...prev, newItem]);
    setActiveVideoId(newId);
    setCustomVideoTitle('');
    setCustomVideoUrl('');
    setShowPlaceVideoBox(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: CINEMATIC FULL-SCREEN HERO */}
      <section className="relative w-full min-h-[720px] lg:h-[880px] flex flex-col justify-between overflow-hidden bg-primary-container text-on-primary -mt-20 pt-20">
        <div className="absolute inset-0 w-full h-full">
          <ResilientImage
            src={currentHero.image}
            fallbackSrc={currentHero.fallback}
            alt={currentHero.alt}
            className="w-full h-full object-cover scale-[1.02] transition-all duration-700 ease-out"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/45 to-primary-container/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-container/85 via-primary-container/30 to-transparent" />

        {/* Top Right Heritage & Region Marker */}
        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-16 pt-8 flex flex-wrap justify-between items-center gap-3">
          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-2 px-4 bg-surface-container-lowest/10 backdrop-blur-md border border-secondary-fixed/25 text-secondary-fixed hover:bg-surface-container-lowest/20 transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span className="font-label-caps text-[10px] uppercase tracking-[0.2em]">
              {STORE_INFO.instagramHandle}
            </span>
          </a>

          <div className="inline-flex items-center gap-3 py-2 px-4 bg-surface-container-lowest/10 backdrop-blur-md border border-secondary-fixed/25">
            <span className="font-label-caps text-[10px] uppercase tracking-[0.22em] text-secondary-fixed">
              Made in India · Guntur · Vijayawada · Tenali · Hyderabad
            </span>
          </div>
        </div>

        {/* Hero Editorial Core Content */}
        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-16 my-auto py-12">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-secondary-fixed" />
              <span className="font-label-caps text-[11px] uppercase tracking-[0.28em] text-secondary-fixed">
                {currentHero.kicker}
              </span>
            </div>

            <h1 className="font-display-hero text-[40px] sm:text-[52px] md:text-[64px] text-on-primary leading-[1.08] tracking-tight">
              The Architecture of{' '}
              <span className="italic font-normal font-title-editorial text-secondary-fixed-dim">
                Pure Comfort.
              </span>
            </h1>

            <p className="font-body-lg text-[16px] text-primary-fixed-dim max-w-xl font-light leading-relaxed">
              Made in India bespoke sofas, motorized home theatre recliners, and custom bar stools—crafted in Guntur with full colour palette customisation for homes across Guntur, Vijayawada, Tenali, and Hyderabad.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-[11px] uppercase tracking-[0.2em] shadow-md hover:bg-secondary-fixed-dim transition-colors duration-200 cursor-pointer"
              >
                <span>Explore Collections</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="#atelier-craft"
                className="inline-flex items-center justify-center px-8 py-4 bg-surface-container-lowest/10 backdrop-blur-md text-on-primary font-label-caps text-[11px] uppercase tracking-[0.2em] hover:bg-surface-container-lowest/20 transition-colors duration-200 border border-on-primary/15"
              >
                <span>Watch Project Videos</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Info Ticker */}
        <div className="relative z-10 w-full bg-primary-container/85 backdrop-blur-md py-4 border-t border-on-primary/10">
          <div className="max-w-[1600px] mx-auto px-6 md:px-16 flex flex-wrap items-center justify-between gap-4 font-label-caps text-[10px] tracking-widest text-primary-fixed-dim uppercase">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => cycleHero(-1)}
                className="p-1 text-secondary-fixed hover:text-on-primary transition-colors cursor-pointer"
                aria-label="Previous hero silhouette"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <span className="text-secondary-fixed font-semibold tabular-nums">
                {currentHero.index}
              </span>
              <button
                type="button"
                onClick={() => cycleHero(1)}
                className="p-1 text-secondary-fixed hover:text-on-primary transition-colors cursor-pointer"
                aria-label="Next hero silhouette"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-on-primary">{currentHero.title}</span>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Ruler className="w-3.5 h-3.5 text-secondary-fixed" />
              <span>Sofas, Bar Stools &amp; Full Colour Palette Customisation</span>
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <Verified className="w-3.5 h-3.5 text-secondary-fixed" />
              <span>Made in India · Call {STORE_INFO.phoneRaw}</span>
            </div>

            <div className="flex items-center gap-2 text-secondary-fixed">
              <span>Gorantla Kakani Rd, Guntur</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BRAND MANIFESTO & PHILOSOPHY */}
      <section className="w-full bg-surface py-24 md:py-28 relative">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="flex items-center justify-between pb-8 border-b border-outline-variant/25">
            <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.3em]">
              Made in India · Guntur Flagship Workshop
            </span>
            <span className="font-label-caps text-[10px] uppercase text-on-surface-variant tracking-[0.2em]">
              02 · Craft Philosophy
            </span>
          </div>

          <div className="py-12 max-w-5xl">
            <p className="font-headline-lg text-[32px] sm:text-[44px] md:text-[56px] text-on-surface leading-[1.12] font-normal">
              “Every living hall, home theatre, and bar room deserves seating{' '}
              <span className="italic text-secondary font-title-editorial">
                tailored to exact room proportions
              </span>{' '}
              and your chosen colour palette.”
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="w-12 h-0.5 bg-secondary mb-6" />
              <h2 className="font-headline-sm text-[24px] text-on-surface">
                Custom-Built in India for Your Home
              </h2>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed font-light">
                Operating from our showroom on Gorantla Kakani Road in Guntur, RK SOFA designs and manufactures complete home seating—from motorized living room recliners and curved sectionals to diamond-tufted bar stools and home theatre beds.
              </p>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed font-light">
                Every piece is Made in India using seasoned hardwood frames, high-density cushioning, and your choice of colour shade, stitch detailing, and pedestal finish—installed personally across Guntur, Vijayawada, Tenali, and up to Hyderabad.
              </p>
            </div>

            <div className="lg:col-span-5 relative mt-4 lg:-mt-8">
              <div className="relative overflow-hidden shadow-xl bg-surface-container">
                <ResilientImage
                  src={LOCAL_ASSETS.atelierStitching}
                  alt="Master Indian craftsman hand-stitching full-grain caramel upholstery with precision tailoring."
                  className="w-full h-[500px] object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-primary/85 via-primary/40 to-transparent text-on-primary">
                  <span className="font-label-caps text-[10px] tracking-widest text-secondary-fixed uppercase block mb-1">
                    Made in India · Guntur Craftsmanship
                  </span>
                  <p className="font-title-editorial text-[18px] italic">
                    Precision double-stitched upholstery, custom bar stools, and tailored recliner frames.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6 lg:pl-4">
              <div className="p-7 bg-surface-container-low border border-outline-variant/25">
                <span className="font-display-hero text-[44px] font-light text-primary block leading-none tabular-nums">
                  100%
                </span>
                <span className="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mt-2">
                  Made in India
                </span>
                <p className="font-body-md text-[13px] text-on-surface-variant mt-2 leading-relaxed font-light">
                  Seasoned Indian hardwood frames, custom foam density, and tailored upholstery built in Guntur.
                </p>
              </div>
              <div className="p-7 bg-surface-container-low border border-outline-variant/25">
                <span className="font-display-hero text-[44px] font-light text-primary block leading-none tabular-nums">
                  3–4
                </span>
                <span className="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mt-2">
                  Weeks Custom Build
                </span>
                <p className="font-body-md text-[13px] text-on-surface-variant mt-2 leading-relaxed font-light">
                  Measured, built, and installed in your residence across Guntur, Vijayawada, Tenali &amp; Hyderabad.
                </p>
              </div>
              <div className="p-7 bg-surface-container-low border border-outline-variant/25">
                <span className="font-display-hero text-[44px] font-light text-primary block leading-none tabular-nums">
                  250+
                </span>
                <span className="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mt-2">
                  Colour Shades
                </span>
                <p className="font-body-md text-[13px] text-on-surface-variant mt-2 leading-relaxed font-light">
                  Full colour palette customisation across PU leather, bouclé, velvet, suede, and woven linen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CURATED FEATURED COLLECTIONS */}
      <section
        className="w-full bg-surface-container-low py-24 md:py-28"
        id="featured-collections"
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
            <div className="space-y-3">
              <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.26em] block">
                Custom Furniture Catalogue · 2025
              </span>
              <h2 className="font-headline-lg text-[36px] md:text-[44px] text-on-surface leading-tight">
                Sofas, Recliners &amp; Custom Silhouettes
              </h2>
              <p className="font-body-md text-[14px] text-on-surface-variant max-w-lg leading-relaxed font-light">
                Customise any sofa, home theatre recliner, or bar stool set—choose exact dimensions, backrest ergonomics, stitching, and any colour from our palette.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-surface-container">
              {HOME_FILTER_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2.5 font-label-caps text-[11px] uppercase tracking-widest transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSofas.map((sofa) => {
              const chosenSwatch =
                selectedSwatches[sofa.id] ?? sofa.swatches[0];
              return (
                <article
                  key={sofa.id}
                  className="group bg-surface flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 border border-outline-variant/20"
                >
                  <div className="relative overflow-hidden bg-surface-container aspect-[4/3]">
                    <ResilientImage
                      src={sofa.image}
                      fallbackSrc={sofa.fallbackImage}
                      alt={sofa.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`font-label-caps text-[10px] uppercase px-3 py-1 tracking-widest ${
                          sofa.badge === 'Bespoke Best-Seller'
                            ? 'bg-secondary text-on-secondary'
                            : 'bg-primary text-on-primary'
                        }`}
                      >
                        {sofa.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-surface/92 backdrop-blur-md px-3 py-1.5 text-on-surface font-label-caps text-[11px] tracking-wider tabular-nums">
                      {sofa.priceLabel}
                    </div>
                  </div>

                  <div className="p-8 flex flex-col justify-between flex-1 space-y-6">
                    <div>
                      <div className="flex items-center justify-between text-secondary font-label-caps text-[10px] uppercase tracking-widest mb-2">
                        <span>{sofa.code}</span>
                        <span>{sofa.suiteLabel}</span>
                      </div>
                      <h3 className="font-headline-sm text-[24px] text-on-surface group-hover:text-secondary transition-colors">
                        {sofa.name}
                      </h3>
                      <p className="font-body-md text-[14px] text-on-surface-variant mt-2 leading-relaxed font-light">
                        {sofa.description}
                      </p>
                    </div>

                    <div className="space-y-4 bg-surface-container-low p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label-caps text-[10px] uppercase text-on-surface-variant truncate">
                          {chosenSwatch.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          {sofa.swatches.map((swatch) => {
                            const selected = swatch.name === chosenSwatch.name;
                            return (
                              <button
                                key={swatch.name}
                                type="button"
                                onClick={() =>
                                  setSelectedSwatches((prev) => ({
                                    ...prev,
                                    [sofa.id]: swatch,
                                  }))
                                }
                                title={swatch.name}
                                aria-label={`Select ${swatch.name}`}
                                className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                                  selected
                                    ? 'ring-2 ring-secondary ring-offset-2 ring-offset-surface-container-low scale-110'
                                    : 'opacity-85 hover:opacity-100'
                                }`}
                                style={{ backgroundColor: swatch.hex }}
                              />
                            );
                          })}
                        </div>
                      </div>
                      <div className="text-[10px] font-label-caps text-outline uppercase tracking-wider flex justify-between tabular-nums">
                        <span>Dimensions: {sofa.dimensionsLabel}</span>
                        <span>
                          {sofa.secondarySpecLabel}: {sofa.secondarySpecValue}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenConfigurator(sofa, chosenSwatch)}
                      className="w-full py-3.5 bg-primary text-on-primary hover:bg-secondary transition-colors duration-200 font-label-caps text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Configure & Enquire</span>
                      <SlidersHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bar Stools & Trade Specification Banner */}
          <div className="mt-14 p-8 bg-surface border border-outline-variant/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Compass className="w-8 h-8 text-secondary shrink-0" strokeWidth={1.5} />
              <div>
                <h3 className="font-headline-sm text-[22px] text-on-surface">
                  Sofas, Bar Stools &amp; Full Colour Palette Guide
                </h3>
                <p className="font-body-md text-[14px] text-on-surface-variant font-light">
                  Explore our complete line of swivel bar stools, home theatre seating, and 250+ custom shade cards—or view the full collection.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="px-6 py-3 bg-primary text-on-primary hover:bg-secondary transition-colors font-label-caps text-[11px] uppercase tracking-widest whitespace-nowrap cursor-pointer"
              >
                View All Collections
              </button>
              <button
                type="button"
                onClick={() => onOpenEditorialModal({ type: 'trade-folio' })}
                className="px-6 py-3 border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary transition-colors font-label-caps text-[11px] uppercase tracking-widest whitespace-nowrap cursor-pointer"
              >
                Download Spec Guide
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: BESPOKE CUSTOMISATION SHOWCASE */}
      <section className="w-full bg-surface py-24 md:py-28 relative" id="bespoke-atelier">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.3em] block">
              Made in India · Bespoke Process
            </span>
            <h2 className="font-headline-lg text-[36px] md:text-[44px] text-on-surface leading-tight">
              Sofas, Bar Stools &amp; Colour Palettes Made to Order
            </h2>
            <p className="font-body-md text-[14px] text-on-surface-variant font-light">
              Every home in Guntur, Vijayawada, Tenali, and Hyderabad has unique dimensions. Our 4-step custom process tailors sizing, posture, and shades to your room.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                num: '01',
                title: 'On-Site Room Measurement',
                desc: 'We visit your residence across Guntur, Vijayawada, Tenali, or Hyderabad to measure wall lengths, home theatre sightlines, and bar counter heights.',
                footer: 'Site Measurement Team',
              },
              {
                num: '02',
                title: 'Sofa & Bar Stool Sizing',
                desc: 'Customise overall sofa length, seat depth, back height, armrest width, or hydraulic bar stool elevation to suit your family and guests.',
                footer: 'Seasoned Indian Hardwood',
              },
              {
                num: '03',
                title: 'Full Colour Palette',
                desc: 'Choose from 250+ shades across camel tan, espresso brown, ivory bouclé, royal sapphire velvet, and dual-tone piping combinations.',
                footer: 'Shade Books At Your Door',
              },
              {
                num: '04',
                title: 'Workshop Build & Setup',
                desc: 'Handcrafted in India with high-density foam, motorized recliners, brass or black legs, and personal delivery & installation in your home.',
                footer: 'Made in India Quality',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-8 bg-surface-container-low border border-outline-variant/20 flex flex-col justify-between group hover:bg-surface-container transition-colors duration-200"
              >
                <span className="font-display-hero text-[44px] font-light text-secondary/40 group-hover:text-secondary transition-colors tabular-nums">
                  {step.num}
                </span>
                <div className="mt-8 space-y-3">
                  <h3 className="font-headline-sm text-[22px] text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-outline/15 text-[10px] font-label-caps uppercase tracking-wider text-secondary">
                  {step.footer}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Material & Colour Palette Explorer */}
          <div className="bg-surface-container p-8 md:p-14 border border-outline-variant/25">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.22em] block">
                  Custom Colour Palette &amp; Finishes
                </span>
                <h3 className="font-headline-md text-[30px] md:text-[32px] text-on-surface leading-tight">
                  Explore Upholstery &amp; Base Swatches
                </h3>
                <p className="font-body-md text-[14px] text-on-surface-variant font-light leading-relaxed">
                  Preview our most requested shades for living room sofas, home theatre recliners, and custom bar stools. Full shade books are brought directly to your home consultation.
                </p>

                <div className="p-6 bg-surface border border-outline-variant/25 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline-sm text-[22px] text-on-surface">
                      {activeSpecimen.title}
                    </span>
                    <span className="font-label-caps text-[10px] text-secondary uppercase tracking-widest">
                      {activeSpecimen.origin}
                    </span>
                  </div>
                  <p className="font-body-md text-[14px] text-on-surface-variant font-light leading-relaxed">
                    {activeSpecimen.description}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2 font-label-caps text-[10px] text-outline uppercase tracking-wider tabular-nums">
                    <span>Spec: {activeSpecimen.weight}</span>
                    <span>Durability: {activeSpecimen.rubTest}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  {MATERIAL_SPECIMENS.map((specimen) => {
                    const isSelected = specimen.id === activeSpecimen.id;
                    return (
                      <button
                        key={specimen.id}
                        type="button"
                        onClick={() => setActiveSpecimenId(specimen.id)}
                        title={specimen.title}
                        aria-label={`Inspect ${specimen.title}`}
                        className={`w-12 h-12 shadow-sm transition-all cursor-pointer ${
                          isSelected
                            ? 'ring-2 ring-secondary ring-offset-2 ring-offset-surface-container scale-105'
                            : 'hover:ring-2 hover:ring-secondary/60'
                        }`}
                        style={{ backgroundColor: specimen.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative overflow-hidden shadow-xl bg-surface-variant">
                  <ResilientImage
                    src={LOCAL_ASSETS.swatchTrunk}
                    alt="RK SOFA bespoke upholstery swatches and colour palette trunk."
                    className="w-full h-[460px] object-cover"
                  />
                  <div className="absolute bottom-6 left-6 right-6 p-6 bg-surface/95 backdrop-blur-md shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-headline-sm text-[22px] text-on-surface">
                        Request Shade Books at Home
                      </h4>
                      <p className="font-body-md text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">
                        Available in Guntur, Vijayawada, Tenali &amp; Hyderabad · Call {STORE_INFO.phoneRaw}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', 'swatch-trunk-section')
                      }
                      className="px-6 py-3 bg-primary text-on-primary font-label-caps text-[11px] uppercase tracking-widest hover:bg-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Request Swatches
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: REAL PROJECT VIDEOS & CUSTOM VIDEO PLACEMENT STUDIO */}
      <section
        className="w-full bg-primary-container text-on-primary py-24 md:py-28 relative overflow-hidden"
        id="atelier-craft"
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div className="space-y-3">
              <span className="font-label-caps text-[10px] uppercase text-secondary-fixed tracking-[0.28em] block">
                Real Client Installations · Made in India
              </span>
              <h2 className="font-headline-lg text-[36px] md:text-[44px] text-on-primary">
                RK SOFAS Project Video Showcase
              </h2>
              <p className="font-body-md text-[14px] text-primary-fixed-dim max-w-2xl font-light">
                Walk through our finished living room recliners, home theatre setups, bar stools, and tan L-shape sectionals—or place your own project video below to preview it in the gallery.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface-container-highest/15 hover:bg-surface-container-highest/25 text-secondary-fixed font-label-caps text-[11px] uppercase tracking-widest transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{STORE_INFO.instagramHandle}</span>
              </a>
              <button
                type="button"
                onClick={() => setShowPlaceVideoBox((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim font-label-caps text-[11px] uppercase tracking-widest transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Place a Video</span>
              </button>
            </div>
          </div>

          {/* Option to Place / Upload Your Own Video */}
          {showPlaceVideoBox && (
            <div className="mb-8 p-6 bg-surface-container-highest/10 border border-secondary-fixed/30 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-headline-sm text-[20px] text-on-primary">
                    Place a Video in Showcase
                  </h3>
                  <p className="font-body-md text-[13px] text-primary-fixed-dim font-light">
                    Upload an MP4/MOV video file from your device or paste a direct video URL to preview it directly in the player.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div className="md:col-span-4">
                  <label className="block font-label-caps text-[10px] uppercase tracking-wider text-secondary-fixed mb-1.5">
                    Video Title (Optional)
                  </label>
                  <input
                    type="text"
                    value={customVideoTitle}
                    onChange={(e) => setCustomVideoTitle(e.target.value)}
                    placeholder="e.g. Vijayawada Villa Living Room"
                    className="w-full bg-primary/60 border border-outline/40 px-3 py-2.5 text-[14px] text-on-primary placeholder:text-outline focus:outline-none focus:border-secondary-fixed"
                  />
                </div>
                <div className="md:col-span-5">
                  <label className="block font-label-caps text-[10px] uppercase tracking-wider text-secondary-fixed mb-1.5">
                    Video URL (.mp4 / .webm)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={customVideoUrl}
                      onChange={(e) => setCustomVideoUrl(e.target.value)}
                      placeholder="https://.../project-video.mp4"
                      className="flex-1 bg-primary/60 border border-outline/40 px-3 py-2.5 text-[14px] text-on-primary placeholder:text-outline focus:outline-none focus:border-secondary-fixed"
                    />
                    <button
                      type="button"
                      onClick={handlePlaceVideoUrl}
                      className="px-4 py-2.5 bg-secondary text-on-secondary hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-caps text-[10px] uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Add URL
                    </button>
                  </div>
                </div>
                <div className="md:col-span-3">
                  <input
                    ref={videoFileInputRef}
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => handleVideoFileUpload(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => videoFileInputRef.current?.click()}
                    className="w-full py-2.5 px-4 border border-secondary-fixed text-secondary-fixed hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-caps text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Video File</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Featured Video Player + Details Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-primary border border-outline/25 overflow-hidden shadow-2xl flex items-center justify-center">
              <video
                key={activeVideo.src}
                src={activeVideo.src}
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[600px] object-contain bg-black"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="p-6 bg-surface-container-highest/10 border border-outline/20 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary-fixed flex items-center gap-2">
                    <Film className="w-3.5 h-3.5" />
                    {activeVideo.tag}
                  </span>
                  <span className="font-label-caps text-[10px] text-primary-fixed-dim">
                    {activeVideo.location}
                  </span>
                </div>
                <h3 className="font-headline-sm text-[24px] text-on-primary leading-snug">
                  {activeVideo.title}
                </h3>
                <p className="font-body-md text-[14px] text-primary-fixed-dim font-light leading-relaxed">
                  {activeVideo.subtitle}
                </p>
              </div>

              {/* Playlist Cards */}
              <div className="space-y-3">
                <span className="font-label-caps text-[10px] uppercase tracking-[0.22em] text-secondary-fixed block">
                  Select Installation Video ({videos.length})
                </span>
                {videos.map((vid, idx) => {
                  const isActive = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideoId(vid.id)}
                      className={`w-full p-4 text-left border transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                        isActive
                          ? 'bg-secondary-fixed/15 border-secondary-fixed text-on-primary'
                          : 'bg-surface-container-highest/5 border-outline/25 text-primary-fixed-dim hover:bg-surface-container-highest/15'
                      }`}
                    >
                      <div className="space-y-1">
                        <span className="font-label-caps text-[10px] uppercase tracking-wider text-secondary-fixed block">
                          0{idx + 1} · {vid.tag}
                        </span>
                        <span className="font-title-editorial text-[16px] text-on-primary block">
                          {vid.title}
                        </span>
                      </div>
                      <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary-fixed shrink-0 pt-1">
                        {isActive ? 'Playing' : 'Watch'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: PRIVATE CLIENT INSTALLATIONS (GUNTUR, VIJAYAWADA, HYDERABAD) */}
      <section className="w-full bg-surface py-24 md:py-28">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14">
            <div className="space-y-3">
              <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.28em] block">
                Regional Residences &amp; Home Theatres
              </span>
              <h2 className="font-headline-lg text-[36px] md:text-[44px] text-on-surface">
                Installed Across Guntur, Vijayawada, Tenali &amp; Hyderabad
              </h2>
            </div>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.2em] hover:text-primary transition-colors flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow {STORE_INFO.instagramHandle}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="bg-surface-container-low border border-outline-variant/20 flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <ResilientImage
                    src={study.image}
                    fallbackSrc={study.fallbackImage}
                    alt={study.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-on-primary font-label-caps text-[10px] uppercase px-3 py-1 tracking-widest">
                    {study.location}
                  </div>
                </div>
                <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="font-title-editorial text-[18px] italic text-secondary leading-snug">
                      {study.quote}
                    </p>
                    <p className="font-body-md text-[14px] text-on-surface-variant font-light leading-relaxed">
                      {study.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline/15 flex items-center justify-between">
                    <span className="font-label-caps text-[10px] uppercase text-on-surface font-semibold tracking-wider">
                      {study.client}
                    </span>
                    <span className="font-label-caps text-[10px] uppercase text-secondary tracking-widest">
                      {study.classification}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: GRAND CALL TO ACTION BANNER */}
      <section className="w-full bg-surface-container py-20 md:py-24 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="relative bg-primary text-on-primary p-10 md:p-20 shadow-2xl overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="font-label-caps text-[10px] uppercase text-secondary-fixed tracking-[0.3em] block">
                Visit Our Guntur Showroom · Made in India
              </span>
              <h2 className="font-headline-lg text-[36px] md:text-[44px] text-on-primary leading-tight">
                Visit RK SOFA at Gorantla Kakani Road, Guntur.
              </h2>
              <p className="font-body-lg text-[16px] text-primary-fixed-dim leading-relaxed font-light">
                {STORE_INFO.storeAddress}. Call {STORE_INFO.phoneRaw} to schedule a showroom viewing or a doorstep measurement visit in Guntur, Vijayawada, Tenali, or Hyderabad.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'commission-form')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-[11px] uppercase tracking-[0.2em] hover:bg-secondary-fixed-dim transition-colors cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <Calendar className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'swatch-trunk-section')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-surface-container-lowest/10 backdrop-blur-md text-on-primary font-label-caps text-[11px] uppercase tracking-[0.2em] hover:bg-surface-container-lowest/20 transition-colors cursor-pointer"
                >
                  <span>Request Colour Swatches</span>
                  <Package className="w-4 h-4" />
                </button>
              </div>
              <div className="pt-8 flex flex-wrap items-center gap-8 font-label-caps text-[10px] tracking-widest text-primary-fixed-dim uppercase">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-secondary-fixed" />
                  <span>Guntur · Vijayawada · Tenali · Hyderabad</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-secondary-fixed" />
                  <span>100% Made in India</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-secondary-fixed" />
                  <span>Direct Helpline: {STORE_INFO.phoneRaw}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
