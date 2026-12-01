import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  Download,
  Hammer,
  LayoutGrid,
  Package,
  SlidersHorizontal,
  Sparkles,
  TableProperties,
  Verified,
  Zap,
} from 'lucide-react';
import {
  BELLAGIO_SPOTLIGHT,
  COLLECTIONS_CATALOGUE,
  STORE_INFO,
} from '../data/catalog';
import type {
  SofaModel,
  SwatchOption,
  SwatchTrunkOrder,
} from '../types/rksofa';
import type { EditorialModalMode } from './EditorialModal';
import { ResilientImage } from './ResilientImage';

interface CollectionsViewProps {
  onOpenConfigurator: (sofa: SofaModel, swatch?: SwatchOption) => void;
  onOpenEditorialModal: (mode: EditorialModalMode) => void;
  onRecordTrunkOrder: (order: SwatchTrunkOrder) => void;
}

const COLLECTION_CATEGORIES = [
  'All Works',
  'Modular Sectionals',
  'Curved Lounge',
  'Power Recliners',
  'Bar Stools & Lounge',
] as const;

const MATERIAL_FILTERS = [
  'All Materials',
  'Premium PU Leather',
  'Bouclé & Textured Weave',
  'Performance Linen',
  'Suede & Velvet',
] as const;

export function CollectionsView({
  onOpenConfigurator,
  onOpenEditorialModal,
  onRecordTrunkOrder,
}: CollectionsViewProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof COLLECTION_CATEGORIES)[number]>('All Works');
  const [selectedMaterial, setSelectedMaterial] =
    useState<(typeof MATERIAL_FILTERS)[number]>('All Materials');
  const [viewMode, setViewMode] = useState<'lookbook' | 'spec'>('lookbook');
  const [cardSwatches, setCardSwatches] = useState<Record<string, SwatchOption>>(
    {}
  );

  // Live Proportion Simulator state
  const [simWidth, setSimWidth] = useState(320);
  const [simDepth, setSimDepth] = useState(115);

  // Swatch Trunk CTA form state
  const [trunkName, setTrunkName] = useState('');
  const [trunkAddress, setTrunkAddress] = useState('');
  const [trunkMaterial, setTrunkMaterial] = useState(
    'Premium Camel & Mocha PU Leather'
  );
  const [trunkSubmittedRef, setTrunkSubmittedRef] = useState<string | null>(
    null
  );

  const filteredCatalogue = COLLECTIONS_CATALOGUE.filter((sofa) => {
    const matchesCategory =
      selectedCategory === 'All Works' || sofa.category === selectedCategory;
    const matchesMaterial =
      selectedMaterial === 'All Materials' ||
      sofa.materialCategory === selectedMaterial ||
      sofa.swatches.some((s) => s.materialGroup === selectedMaterial);
    return matchesCategory && matchesMaterial;
  });

  const svgOuterWidth = Math.round(((simWidth - 240) / 180) * 110 + 210);
  const svgOuterHeight = Math.round(((simDepth - 95) / 40) * 32 + 68);
  const svgX = Math.round((400 - svgOuterWidth) / 2);
  const svgY = Math.round((130 - svgOuterHeight) / 2);
  const cushionWidth = Math.round((svgOuterWidth - 40) / 2);

  const exportSpecSheet = () => {
    const content = [
      'RK SOFA — GUNTUR (MADE IN INDIA)',
      'CUSTOM PROPORTION & PALETTE SPECIFICATION',
      '======================================',
      'Reference Model: Custom Modular / L-Shape Suite',
      `Custom Overall Width: ${simWidth} cm`,
      `Seat Depth Envelope: ${simDepth} cm`,
      'Chassis Frame: Seasoned Indian Hardwood',
      'Lead Time: 3–4 Weeks · Guntur Workshop',
      '======================================',
      `Showroom: ${STORE_INFO.storeAddress}`,
      `Phone / WhatsApp: ${STORE_INFO.phoneRaw}`,
      `Instagram: ${STORE_INFO.instagramHandle}`,
      `Service Regions: ${STORE_INFO.serviceRegions}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `RK_SOFA_Guntur_${simWidth}x${simDepth}cm_Spec.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleTrunkSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!trunkName.trim() || !trunkAddress.trim()) return;
    const ref = `#TRK-${Math.floor(1000 + Math.random() * 9000)}`;
    onRecordTrunkOrder({
      reference: ref,
      recipient: trunkName.trim(),
      email: 'Guntur Showroom Desk',
      address: trunkAddress.trim(),
      affinities: [trunkMaterial],
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setTrunkSubmittedRef(ref);
    setTrunkName('');
    setTrunkAddress('');
  };

  return (
    <div className="flex flex-col w-full bg-surface">
      {/* 1. Gallery Header & Curation Bar */}
      <section className="max-w-[1600px] w-full mx-auto px-6 md:px-16 pt-12 pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-secondary" />
              <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.22em]">
                Made in India · Sofas, Recliners &amp; Bar Stools
              </span>
            </div>
            <h1 className="font-display-hero text-[40px] md:text-[64px] text-on-surface tracking-tight leading-[1.08]">
              Custom Seating &amp; Bar Collection
            </h1>
            <p className="font-body-lg text-[16px] text-on-surface-variant max-w-2xl font-light leading-relaxed">
              Every sofa, home theatre recliner, and bar stool is handcrafted in India to your room measurements, with full colour palette customisation across 250+ shades. Serving Guntur, Vijayawada, Tenali, and Hyderabad.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-6 font-label-caps text-[12px] text-on-surface-variant uppercase tracking-wider tabular-nums">
              <span>
                Origin: <strong className="text-on-surface font-semibold">Made in India</strong>
              </span>
              <span>
                Lead: <strong className="text-on-surface font-semibold">3–4 Wks</strong>
              </span>
              <span>
                Workshop: <strong className="text-on-surface font-semibold">Guntur, AP</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 text-secondary font-label-caps text-[10px] uppercase tracking-[0.2em]">
              <Verified className="w-3.5 h-3.5" />
              <span>Custom Sizing · Full Colour Palette · Call {STORE_INFO.phoneRaw}</span>
            </div>
          </div>
        </div>

        {/* Filter & Curation Bar */}
        <div className="bg-surface-container-low p-4 md:p-6 border border-outline-variant/25">
          <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {COLLECTION_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 font-label-caps text-[11px] uppercase tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container hover:bg-surface-variant text-on-surface-variant'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
              <div className="flex items-center gap-2">
                <span className="font-label-caps text-[10px] uppercase text-on-surface-variant tracking-wider">
                  Material:
                </span>
                <div className="relative inline-block">
                  <select
                    value={selectedMaterial}
                    onChange={(e) =>
                      setSelectedMaterial(
                        e.target.value as (typeof MATERIAL_FILTERS)[number]
                      )
                    }
                    aria-label="Filter collections by material"
                    className="bg-surface-container text-on-surface font-label-caps text-[11px] uppercase tracking-wider px-3 py-2 pr-8 focus:outline-none appearance-none cursor-pointer"
                  >
                    {MATERIAL_FILTERS.map((mat) => (
                      <option key={mat} value={mat}>
                        {mat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-secondary pointer-events-none absolute right-2 top-2.5" />
                </div>
              </div>

              <div className="flex items-center bg-surface-container p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('lookbook')}
                  title="Editorial Lookbook View"
                  aria-label="Editorial Lookbook View"
                  className={`p-2 transition-colors cursor-pointer ${
                    viewMode === 'lookbook'
                      ? 'bg-surface text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('spec')}
                  title="Technical Spec Grid"
                  aria-label="Technical Spec Grid"
                  className={`p-2 transition-colors cursor-pointer ${
                    viewMode === 'spec'
                      ? 'bg-surface text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <TableProperties className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Showcase: The Amaravati Modulare */}
      <section className="max-w-[1600px] w-full mx-auto px-6 md:px-16 mb-20">
        <div className="bg-surface-container-low border border-outline-variant/25 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[420px] lg:min-h-[600px] bg-surface-container">
              <ResilientImage
                src={BELLAGIO_SPOTLIGHT.image}
                fallbackSrc={BELLAGIO_SPOTLIGHT.fallbackImage}
                alt={BELLAGIO_SPOTLIGHT.imageAlt}
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute top-6 left-6 bg-surface/92 backdrop-blur-md px-4 py-2 shadow-sm">
                <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.2em] block">
                  {BELLAGIO_SPOTLIGHT.badge}
                </span>
                <span className="font-headline-sm text-[22px] text-on-surface">
                  {BELLAGIO_SPOTLIGHT.code}
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 hidden md:flex items-center justify-between bg-surface-container-lowest/88 backdrop-blur-md p-4 text-on-surface shadow-sm">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="font-label-caps text-[10px] uppercase text-secondary">
                      Configuration
                    </p>
                    <p className="font-label-caps text-[12px] font-medium text-on-surface">
                      6-Element Modular Suite
                    </p>
                  </div>
                  <div className="w-[1px] h-8 bg-surface-variant" />
                  <div>
                    <p className="font-label-caps text-[10px] uppercase text-secondary">
                      Length as Shown
                    </p>
                    <p className="font-label-caps text-[12px] font-medium text-on-surface tabular-nums">
                      400 cm (Customisable)
                    </p>
                  </div>
                  <div className="w-[1px] h-8 bg-surface-variant" />
                  <div>
                    <p className="font-label-caps text-[10px] uppercase text-secondary">
                      Build Origin
                    </p>
                    <p className="font-label-caps text-[12px] font-medium text-on-surface">
                      Made in India
                    </p>
                  </div>
                </div>
                <Compass className="w-5 h-5 text-secondary" />
              </div>
            </div>

            <div className="lg:col-span-5 p-8 md:p-12 lg:p-14 flex flex-col justify-between bg-surface-container-low">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.25em] block">
                    Total Home Seating Suite
                  </span>
                  <h2 className="font-headline-lg text-[34px] md:text-[42px] text-on-surface leading-tight">
                    {BELLAGIO_SPOTLIGHT.name}
                  </h2>
                  <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed font-light">
                    {BELLAGIO_SPOTLIGHT.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-4 p-3.5 bg-surface-container-lowest border border-outline-variant/20">
                    <Sparkles className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-label-caps text-[12px] uppercase font-semibold text-on-surface">
                        Full Colour Palette &amp; Dual-Tone Stitching
                      </h3>
                      <p className="font-body-md text-[12px] text-on-surface-variant font-light mt-0.5">
                        250+ shades across camel PU leather, bouclé, velvet, and contrast thread piping.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-3.5 bg-surface-container-lowest border border-outline-variant/20">
                    <Hammer className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-label-caps text-[12px] uppercase font-semibold text-on-surface">
                        Seasoned Indian Hardwood Frame
                      </h3>
                      <p className="font-body-md text-[12px] text-on-surface-variant font-light mt-0.5">
                        Handcrafted in Guntur with reinforced joinery and high-density memory pocket cushions.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-3.5 bg-surface-container-lowest border border-outline-variant/20">
                    <Zap className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-label-caps text-[12px] uppercase font-semibold text-on-surface">
                        Integrated Recliners &amp; Console Amenities
                      </h3>
                      <p className="font-body-md text-[12px] text-on-surface-variant font-light mt-0.5">
                        Optional motorized recliners, brass or matte cup holders, USB ports, and armrest storage.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-label-caps text-[11px] uppercase text-on-surface-variant">
                    Custom Commission
                  </span>
                  <div className="text-right">
                    <span className="font-title-editorial text-[24px] text-on-surface tabular-nums">
                      {BELLAGIO_SPOTLIGHT.priceLabel}
                    </span>
                    <p className="font-label-caps text-[10px] text-secondary uppercase tracking-widest">
                      Delivery in Guntur, Vijayawada, Tenali &amp; Hyderabad
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenConfigurator(BELLAGIO_SPOTLIGHT)}
                    className="flex-1 bg-primary text-on-primary py-4 px-6 font-label-caps text-[11px] uppercase tracking-[0.2em] text-center hover:bg-secondary transition-colors duration-200 cursor-pointer"
                  >
                    Customise Size &amp; Colour
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenEditorialModal({ type: 'trade-folio' })}
                    className="flex items-center justify-center gap-2 px-6 py-4 bg-surface-container-high text-on-surface hover:bg-secondary hover:text-on-secondary font-label-caps text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Spec Guide</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Master Catalogue Grid */}
      <section className="max-w-[1600px] w-full mx-auto px-6 md:px-16 mb-20">
        <div className="flex items-end justify-between mb-8 pb-4 border-b border-outline-variant/25">
          <div>
            <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.22em] block mb-2">
              Made in India · Custom Workshop
            </span>
            <h2 className="font-headline-md text-[30px] md:text-[32px] text-on-surface">
              Sofas, Home Theatre Seating &amp; Bar Stools
            </h2>
          </div>
          <p className="hidden md:block font-body-md text-[14px] text-on-surface-variant max-w-sm text-right font-light">
            Built to order in Guntur for residences across Guntur, Vijayawada, Tenali &amp; Hyderabad.
          </p>
        </div>

        {filteredCatalogue.length === 0 ? (
          <div className="p-12 bg-surface-container-low text-center space-y-4 border border-outline-variant/25">
            <p className="font-headline-sm text-[22px] text-on-surface">
              No pieces match the current material and category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Works');
                setSelectedMaterial('All Materials');
              }}
              className="px-6 py-3 bg-primary text-on-primary font-label-caps text-[11px] uppercase tracking-[0.18em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'lookbook' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCatalogue.map((sofa) => {
              const activeSwatch =
                cardSwatches[sofa.id] ?? sofa.swatches[0];
              return (
                <article
                  key={sofa.id}
                  className="group bg-surface-container-low border border-outline-variant/20 flex flex-col justify-between transition-all duration-300 hover:shadow-lg"
                >
                  <div>
                    <div className="relative overflow-hidden bg-surface-container aspect-[4/3]">
                      <ResilientImage
                        src={sofa.image}
                        fallbackSrc={sofa.fallbackImage}
                        alt={sofa.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 bg-surface/92 backdrop-blur-sm px-3 py-1 font-label-caps text-[10px] uppercase text-on-surface">
                        {sofa.badge}
                      </span>
                      <span className="absolute top-4 right-4 bg-surface-container-highest/92 px-2.5 py-1 font-label-caps text-[10px] text-secondary uppercase tracking-widest tabular-nums">
                        Build: {sofa.leadTime}
                      </span>
                    </div>

                    <div className="p-6 md:p-8 space-y-4">
                      <div className="space-y-1">
                        <span className="font-label-caps text-[10px] text-secondary uppercase tracking-[0.18em]">
                          {sofa.code}
                        </span>
                        <h3 className="font-headline-sm text-[22px] text-on-surface group-hover:text-secondary transition-colors">
                          {sofa.name}
                        </h3>
                        <p className="font-body-md text-[14px] text-on-surface-variant font-light line-clamp-2 leading-relaxed">
                          {sofa.description}
                        </p>
                      </div>

                      <div className="bg-surface-container-lowest/70 p-3 space-y-1.5">
                        <div className="flex justify-between font-label-caps text-[10px] tabular-nums">
                          <span className="text-on-surface-variant uppercase tracking-wider">
                            Default Size:
                          </span>
                          <span className="text-on-surface font-medium">
                            {sofa.dimensionsLabel}
                          </span>
                        </div>
                        <div className="flex justify-between font-label-caps text-[10px]">
                          <span className="text-on-surface-variant uppercase tracking-wider">
                            {sofa.secondarySpecLabel}:
                          </span>
                          <span className="text-on-surface font-medium">
                            {sofa.secondarySpecValue}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2 pt-1">
                        <span className="font-label-caps text-[10px] uppercase text-on-surface-variant block tracking-wider">
                          Selected Shade: <strong className="text-on-surface">{activeSwatch.name}</strong>
                        </span>
                        <div className="flex items-center gap-2">
                          {sofa.swatches.map((sw) => {
                            const isSelected = sw.name === activeSwatch.name;
                            return (
                              <button
                                key={sw.name}
                                type="button"
                                onClick={() =>
                                  setCardSwatches((prev) => ({
                                    ...prev,
                                    [sofa.id]: sw,
                                  }))
                                }
                                title={sw.name}
                                aria-label={`Choose ${sw.name}`}
                                className={`w-6 h-6 transition-all cursor-pointer ${
                                  isSelected
                                    ? 'ring-1 ring-secondary ring-offset-2 ring-offset-surface-container-low'
                                    : 'hover:opacity-80'
                                }`}
                                style={{ backgroundColor: sw.hex }}
                              />
                            );
                          })}
                          <span className="font-label-caps text-[10px] text-secondary pl-2 tabular-nums">
                            +{sofa.extraSwatchCount} Shades
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 pt-0 flex items-center justify-between gap-4 mt-auto">
                    <div>
                      <span className="font-label-caps text-[10px] uppercase text-on-surface-variant block">
                        Starting At
                      </span>
                      <span className="font-title-editorial text-[20px] text-on-surface font-medium tabular-nums">
                        {sofa.priceLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenConfigurator(sofa, activeSwatch)}
                      className="px-4 py-2.5 bg-primary text-on-primary hover:bg-secondary font-label-caps text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
                    >
                      Customise &amp; Price
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-surface-container-low border border-outline-variant/30 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/40 bg-surface-container font-label-caps text-[10px] uppercase tracking-[0.18em] text-secondary">
                  <th className="py-4 px-6">Suite</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Default Size</th>
                  <th className="py-4 px-6">Build Time</th>
                  <th className="py-4 px-6">Starting Price</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/25 font-body-md text-[14px]">
                {filteredCatalogue.map((sofa) => (
                  <tr
                    key={sofa.id}
                    className="hover:bg-surface-container/60 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <span className="font-title-editorial text-[17px] text-on-surface block">
                        {sofa.name}
                      </span>
                      <span className="font-label-caps text-[10px] text-outline uppercase">
                        {sofa.code}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-on-surface-variant">
                      {sofa.category}
                    </td>
                    <td className="py-4 px-6 tabular-nums text-on-surface">
                      {sofa.dimensionsLabel}
                    </td>
                    <td className="py-4 px-6 tabular-nums text-on-surface-variant">
                      {sofa.leadTime}
                    </td>
                    <td className="py-4 px-6 tabular-nums font-medium text-on-surface">
                      {sofa.priceLabel}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenConfigurator(sofa)}
                        className="px-4 py-2 bg-primary text-on-primary hover:bg-secondary font-label-caps text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                      >
                        Configure
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 4. Interactive Tailoring Specifications Bar */}
      <section className="max-w-[1600px] w-full mx-auto px-6 md:px-16 mb-20">
        <div className="bg-surface-container-high p-8 md:p-14 border border-outline-variant/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.25em] block">
                Custom Room Sizing · Made in India
              </span>
              <h2 className="font-headline-md text-[30px] md:text-[32px] text-on-surface">
                Built To Your Exact Room Dimensions
              </h2>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed font-light">
                Every frame in our Guntur workshop is cut to order. We adjust sofa length, seat depth, back height, bar stool elevation, and foam firmness to match your floorplan.
              </p>
              <div className="space-y-3 pt-4">
                {[
                  'Seat Depth Adaptation: 95cm to 135cm',
                  'Custom Length & L-Shape Wing Sizing',
                  'Full Colour Palette & Dual-Tone Stitching Options',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-on-surface"
                  >
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span className="font-label-caps text-[11px] uppercase tracking-wider">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface p-6 md:p-8 border border-outline-variant/25 shadow-sm">
              <div className="flex items-center justify-between pb-6 border-b border-surface-variant/60">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal className="w-4 h-4 text-secondary" />
                  <span className="font-label-caps text-[12px] uppercase font-semibold text-on-surface tracking-wider">
                    Live Proportion Simulator
                  </span>
                </div>
                <span className="font-label-caps text-[10px] text-secondary uppercase tracking-widest">
                  Guntur Custom Workshop
                </span>
              </div>

              <div className="my-8 py-6 px-4 bg-surface-container-low flex flex-col items-center justify-center relative">
                <svg
                  className="w-full max-w-md h-40 text-on-surface"
                  fill="none"
                  viewBox="0 0 400 155"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    fill="currentColor"
                    fillOpacity="0.04"
                    height={svgOuterHeight}
                    rx="4"
                    stroke="currentColor"
                    strokeDasharray="2 2"
                    strokeWidth="1.5"
                    width={svgOuterWidth}
                    x={svgX}
                    y={svgY}
                  />
                  <rect
                    fill="currentColor"
                    fillOpacity="0.08"
                    height={svgOuterHeight - 20}
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    width={cushionWidth}
                    x={svgX + 15}
                    y={svgY + 10}
                  />
                  <rect
                    fill="currentColor"
                    fillOpacity="0.08"
                    height={svgOuterHeight - 20}
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    width={cushionWidth}
                    x={svgX + 25 + cushionWidth}
                    y={svgY + 10}
                  />
                  <path
                    d={`M${svgX} ${svgY + svgOuterHeight + 14} L${svgX + svgOuterWidth} ${svgY + svgOuterHeight + 14}`}
                    stroke="#725B38"
                    strokeWidth="1"
                  />
                  <path
                    d={`M${svgX} ${svgY + svgOuterHeight + 9} L${svgX} ${svgY + svgOuterHeight + 19}`}
                    stroke="#725B38"
                    strokeWidth="1"
                  />
                  <path
                    d={`M${svgX + svgOuterWidth} ${svgY + svgOuterHeight + 9} L${svgX + svgOuterWidth} ${svgY + svgOuterHeight + 19}`}
                    stroke="#725B38"
                    strokeWidth="1"
                  />
                  <path
                    d={`M${svgX + svgOuterWidth + 14} ${svgY} L${svgX + svgOuterWidth + 14} ${svgY + svgOuterHeight}`}
                    stroke="#725B38"
                    strokeWidth="1"
                  />
                  <text
                    fill="#725B38"
                    fontFamily="Montserrat"
                    fontSize="9"
                    letterSpacing="1"
                    textAnchor="middle"
                    x="200"
                    y={svgY + svgOuterHeight + 28}
                  >
                    LENGTH: {simWidth} CM
                  </text>
                  <text
                    fill="#725B38"
                    fontFamily="Montserrat"
                    fontSize="9"
                    letterSpacing="1"
                    textAnchor="middle"
                    transform={`rotate(90 ${svgX + svgOuterWidth + 28} ${svgY + svgOuterHeight / 2})`}
                    x={svgX + svgOuterWidth + 28}
                    y={svgY + svgOuterHeight / 2}
                  >
                    DEPTH: {simDepth} CM
                  </text>
                </svg>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2 font-label-caps text-[12px]">
                    <span className="text-on-surface-variant uppercase tracking-wider">
                      Custom Width Expansion
                    </span>
                    <span className="text-on-surface font-semibold tabular-nums">
                      {simWidth} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={240}
                    max={420}
                    step={10}
                    value={simWidth}
                    onChange={(e) => setSimWidth(Number(e.target.value))}
                    aria-label="Custom Width Expansion"
                    className="w-full h-1 bg-surface-variant accent-secondary cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-outline font-label-caps mt-1">
                    <span>240 cm (Apartment)</span>
                    <span>320 cm (Standard)</span>
                    <span>420 cm (Grand Hall)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2 font-label-caps text-[12px]">
                    <span className="text-on-surface-variant uppercase tracking-wider">
                      Seat Depth Envelope
                    </span>
                    <span className="text-on-surface font-semibold tabular-nums">
                      {simDepth} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={95}
                    max={135}
                    step={5}
                    value={simDepth}
                    onChange={(e) => setSimDepth(Number(e.target.value))}
                    aria-label="Seat Depth Envelope"
                    className="w-full h-1 bg-surface-variant accent-secondary cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-outline font-label-caps mt-1">
                    <span>95 cm (Formal)</span>
                    <span>115 cm (Balanced)</span>
                    <span>135 cm (Deep Lounge)</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-surface-variant/40 flex flex-wrap items-center justify-between gap-4">
                <span className="font-label-caps text-[10px] text-secondary uppercase tracking-widest">
                  Site Visit Available Across Guntur, Vijayawada, Tenali &amp; Hyderabad
                </span>
                <button
                  type="button"
                  onClick={exportSpecSheet}
                  className="inline-flex items-center gap-2 font-label-caps text-[10px] uppercase text-on-surface font-medium hover:text-secondary underline tracking-[0.18em] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Custom Spec Sheet</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Regional Swatch Book Home Visit CTA */}
      <section className="max-w-[1600px] w-full mx-auto px-6 md:px-16 mb-24">
        <div className="relative bg-surface-container-low overflow-hidden p-8 md:p-16 border border-outline-variant/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-secondary" />
                <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.25em]">
                  Doorstep Consultation
                </span>
              </div>
              <h2 className="font-headline-lg text-[36px] md:text-[44px] text-on-surface leading-tight">
                See Our Colour Palettes &amp; Swatches In Your Home Light.
              </h2>
              <p className="font-body-lg text-[16px] text-on-surface-variant max-w-xl font-light leading-relaxed">
                Our Guntur team brings full PU leather, bouclé, velvet, and linen shade books directly to your home across Guntur, Vijayawada, Tenali, and up to Hyderabad.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-surface-container-lowest border border-outline-variant/20">
                  <span className="font-headline-sm text-[24px] text-on-surface block tabular-nums">
                    250+
                  </span>
                  <span className="font-label-caps text-[10px] text-secondary uppercase">
                    Colour Shades
                  </span>
                </div>
                <div className="p-4 bg-surface-container-lowest border border-outline-variant/20">
                  <span className="font-headline-sm text-[24px] text-on-surface block tabular-nums">
                    4 Cities
                  </span>
                  <span className="font-label-caps text-[10px] text-secondary uppercase">
                    Guntur · VJA · TNL · HYD
                  </span>
                </div>
                <div className="p-4 bg-surface-container-lowest border border-outline-variant/20 col-span-2 sm:col-span-1">
                  <span className="font-headline-sm text-[24px] text-on-surface block tabular-nums">
                    Free
                  </span>
                  <span className="font-label-caps text-[10px] text-secondary uppercase">
                    Home Measurement
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface p-8 border border-outline-variant/25 shadow-sm">
              <h3 className="font-headline-sm text-[22px] text-on-surface mb-2">
                Request Shade Book Visit
              </h3>
              <p className="font-body-md text-[12px] text-on-surface-variant mb-6 font-light">
                Share your location and preferred material finish. Call {STORE_INFO.phoneRaw} for immediate scheduling.
              </p>
              <form className="space-y-4" onSubmit={handleTrunkSubmit}>
                <div>
                  <label className="block font-label-caps text-[10px] text-secondary uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-b border-outline/40 focus:border-on-surface text-on-surface font-body-md text-[14px] p-2.5 focus:outline-none transition-colors"
                    placeholder="e.g. Rajesh Chowdary"
                    type="text"
                    required
                    value={trunkName}
                    onChange={(e) => setTrunkName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[10px] text-secondary uppercase tracking-wider mb-1">
                    City &amp; Neighbourhood (Guntur / Vijayawada / Tenali / Hyd)
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-b border-outline/40 focus:border-on-surface text-on-surface font-body-md text-[14px] p-2.5 focus:outline-none transition-colors"
                    placeholder="Guntur / Vijayawada / Tenali / Hyderabad"
                    type="text"
                    required
                    value={trunkAddress}
                    onChange={(e) => setTrunkAddress(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-[10px] text-secondary uppercase tracking-wider mb-1">
                    Preferred Material &amp; Palette
                  </label>
                  <select
                    value={trunkMaterial}
                    onChange={(e) => setTrunkMaterial(e.target.value)}
                    className="w-full bg-surface-container-low border-b border-outline/40 focus:border-on-surface text-on-surface font-body-md text-[14px] p-2.5 focus:outline-none cursor-pointer"
                  >
                    <option>Premium Camel &amp; Mocha PU Leather</option>
                    <option>Soft Ivory &amp; Taupe Bouclé Weaves</option>
                    <option>Royal Velvet &amp; Suede (Bar Stools &amp; Lounge)</option>
                    <option>Complete 250+ Shade Book Library</option>
                  </select>
                </div>
                <div className="pt-3">
                  <button
                    className="w-full bg-primary text-on-primary hover:bg-secondary py-3.5 px-6 font-label-caps text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 cursor-pointer"
                    type="submit"
                  >
                    Book Swatch Visit
                  </button>
                </div>
                {trunkSubmittedRef && (
                  <div className="p-3 bg-secondary-fixed/40 border border-secondary text-on-surface text-[12px]">
                    Request confirmed ({trunkSubmittedRef}). Our Guntur team will call from {STORE_INFO.phoneRaw} to confirm your visit.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
