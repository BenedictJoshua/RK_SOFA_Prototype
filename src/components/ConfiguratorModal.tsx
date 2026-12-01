import { useEffect, useState } from 'react';
import { Bookmark, Check, Palette, Ruler, X } from 'lucide-react';
import type { SavedSpecification, SofaModel, SwatchOption } from '../types/rksofa';
import { ResilientImage } from './ResilientImage';

interface ConfiguratorModalProps {
  sofa: SofaModel | null;
  initialSwatch?: SwatchOption | null;
  onClose: () => void;
  onSaveSpec: (spec: SavedSpecification) => void;
  onProceedToConsult: (prefillText: string) => void;
}

const FIRMNESS_OPTIONS: SavedSpecification['firmness'][] = [
  'Soft Feather-Feel',
  'Medium Hybrid',
  'Firm Orthopaedic',
];

const PLINTH_OPTIONS: {
  name: SavedSpecification['plinth'];
  hex: string;
}[] = [
  { name: 'Brushed Brass', hex: '#A38A62' },
  { name: 'Teak Wood', hex: '#4B3A2C' },
  { name: 'Matte Black Steel', hex: '#1F1F1D' },
];

export function ConfiguratorModal({
  sofa,
  initialSwatch,
  onClose,
  onSaveSpec,
  onProceedToConsult,
}: ConfiguratorModalProps) {
  const [lengthCm, setLengthCm] = useState(340);
  const [depthCm, setDepthCm] = useState(115);
  const [firmness, setFirmness] =
    useState<SavedSpecification['firmness']>('Medium Hybrid');
  const [plinth, setPlinth] =
    useState<SavedSpecification['plinth']>('Brushed Brass');
  const [selectedSwatch, setSelectedSwatch] = useState<SwatchOption | null>(null);
  const [customColorHex, setCustomColorHex] = useState('#A56A3A');
  const [usingCustomColor, setUsingCustomColor] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (sofa) {
      setLengthCm(sofa.defaultLengthCm);
      setDepthCm(sofa.defaultDepthCm);
      const startSwatch = initialSwatch ?? sofa.swatches[0];
      setSelectedSwatch(startSwatch);
      setCustomColorHex(startSwatch.hex);
      setUsingCustomColor(false);
      setFirmness('Medium Hybrid');
      setPlinth('Brushed Brass');
      setSavedNotice(false);
    }
  }, [sofa, initialSwatch]);

  if (!sofa) return null;

  const baseSwatch = selectedSwatch ?? sofa.swatches[0];
  const activeSwatch: SwatchOption = usingCustomColor
    ? {
        name: `Custom Shade (${customColorHex.toUpperCase()})`,
        hex: customColorHex,
        materialGroup: baseSwatch.materialGroup,
      }
    : baseSwatch;

  const lengthDelta = lengthCm - sofa.defaultLengthCm;
  const depthDelta = depthCm - sofa.defaultDepthCm;
  const estimatedPrice = Math.max(
    sofa.priceInr,
    sofa.priceInr + Math.round(lengthDelta * 260 + depthDelta * 320)
  );

  const svgRectWidth = Math.round(((lengthCm - 120) / 340) * 140 + 170);
  const svgRectHeight = Math.round(((depthCm - 50) / 100) * 32 + 68);
  const svgX = Math.round((400 - svgRectWidth) / 2);
  const svgY = Math.round((150 - svgRectHeight) / 2) - 5;

  const handleSave = () => {
    const spec: SavedSpecification = {
      id: `${sofa.id}-${Date.now()}`,
      sofaId: sofa.id,
      sofaName: sofa.name,
      sofaCode: sofa.code,
      swatchName: activeSwatch.name,
      swatchHex: activeSwatch.hex,
      lengthCm,
      depthCm,
      firmness,
      plinth,
      estimatedPriceInr: estimatedPrice,
      savedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    onSaveSpec(spec);
    setSavedNotice(true);
  };

  const handleCommission = () => {
    const summary = `Custom Configuration — ${sofa.name} (${sofa.code}): ${lengthCm}cm L × ${depthCm}cm D, Colour/Finish: ${activeSwatch.name}, Cushion Core: ${firmness}, Base: ${plinth} (Est. ₹${estimatedPrice.toLocaleString('en-IN')}).`;
    onProceedToConsult(summary);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-primary/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Configure ${sofa.name}`}
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-surface shadow-2xl border border-outline-variant/40">
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-10 py-5 bg-surface/95 backdrop-blur-md border-b border-outline-variant/30">
          <div>
            <span className="font-label-caps text-[10px] uppercase tracking-[0.24em] text-secondary block">
              Made in India Custom Studio · {sofa.code}
            </span>
            <h2 className="font-headline-sm text-[24px] text-on-surface">
              {sofa.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            aria-label="Close configurator"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-surface-container-low p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-container shadow-sm">
              <ResilientImage
                src={sofa.image}
                fallbackSrc={sofa.fallbackImage}
                alt={sofa.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-surface/95 backdrop-blur-md px-4 py-2 shadow-sm flex items-center gap-3">
                <span
                  className="w-4 h-4 rounded-full border border-outline/30 shrink-0"
                  style={{ backgroundColor: activeSwatch.hex }}
                />
                <span className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                  {activeSwatch.name}
                </span>
              </div>
            </div>

            <div className="bg-surface p-5 border border-outline-variant/30">
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-secondary flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5" />
                  Plan View Projection
                </span>
                <span className="font-label-caps text-[10px] text-outline uppercase tabular-nums">
                  {lengthCm} × {depthCm} × {sofa.defaultHeightCm} cm
                </span>
              </div>
              <svg
                className="w-full h-36 text-on-surface"
                viewBox="0 0 400 155"
                fill="none"
              >
                <rect
                  x={svgX}
                  y={svgY}
                  width={svgRectWidth}
                  height={svgRectHeight}
                  rx="2"
                  fill={activeSwatch.hex}
                  fillOpacity="0.24"
                  stroke="#1c1c18"
                  strokeWidth="1.5"
                />
                <rect
                  x={svgX + 12}
                  y={svgY + 10}
                  width={svgRectWidth / 2 - 16}
                  height={svgRectHeight - 20}
                  stroke="#725B38"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <rect
                  x={svgX + svgRectWidth / 2 + 4}
                  y={svgY + 10}
                  width={svgRectWidth / 2 - 16}
                  height={svgRectHeight - 20}
                  stroke="#725B38"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <line
                  x1={svgX}
                  y1={svgY + svgRectHeight + 14}
                  x2={svgX + svgRectWidth}
                  y2={svgY + svgRectHeight + 14}
                  stroke="#725B38"
                  strokeWidth="1"
                />
                <text
                  x="200"
                  y={svgY + svgRectHeight + 28}
                  textAnchor="middle"
                  fill="#725B38"
                  fontSize="10"
                  fontFamily="Montserrat"
                  letterSpacing="1"
                >
                  LENGTH: {lengthCm} CM · DEPTH: {depthCm} CM
                </text>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2 font-label-caps text-[11px]">
                    <span className="uppercase tracking-wider text-on-surface-variant">
                      Custom Width / Length (5cm steps)
                    </span>
                    <span className="font-semibold text-on-surface tabular-nums">
                      {lengthCm} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={120}
                    max={460}
                    step={5}
                    value={lengthCm}
                    onChange={(e) => setLengthCm(Number(e.target.value))}
                    className="w-full h-1.5 bg-surface-variant accent-secondary cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2 font-label-caps text-[11px]">
                    <span className="uppercase tracking-wider text-on-surface-variant">
                      Seat Depth Envelope
                    </span>
                    <span className="font-semibold text-on-surface tabular-nums">
                      {depthCm} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={55}
                    max={150}
                    step={5}
                    value={depthCm}
                    onChange={(e) => setDepthCm(Number(e.target.value))}
                    className="w-full h-1.5 bg-surface-variant accent-secondary cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-label-caps text-[11px] uppercase tracking-wider text-on-surface-variant">
                    Colour Palette: <strong className="text-on-surface">{activeSwatch.name}</strong>
                  </span>
                  <label className="inline-flex items-center gap-1.5 font-label-caps text-[10px] uppercase tracking-wider text-secondary cursor-pointer">
                    <Palette className="w-3.5 h-3.5" />
                    <span>Custom Shade</span>
                    <input
                      type="color"
                      value={customColorHex}
                      onChange={(e) => {
                        setCustomColorHex(e.target.value);
                        setUsingCustomColor(true);
                      }}
                      aria-label="Pick custom colour shade"
                      className="w-6 h-6 p-0 border border-outline-variant cursor-pointer bg-transparent"
                    />
                  </label>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {sofa.swatches.map((swatch) => {
                    const isSelected =
                      !usingCustomColor && swatch.name === activeSwatch.name;
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => {
                          setSelectedSwatch(swatch);
                          setUsingCustomColor(false);
                        }}
                        className={`flex items-center gap-2.5 px-3 py-2 border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-secondary bg-surface-container-low'
                            : 'border-outline-variant/40 hover:border-outline'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full shrink-0 border border-outline/20"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                          {swatch.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block font-label-caps text-[11px] uppercase tracking-wider text-on-surface-variant mb-3">
                  Cushion Comfort & Foam Density
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {FIRMNESS_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFirmness(opt)}
                      className={`py-2.5 px-2 font-label-caps text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                        firmness === opt
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block font-label-caps text-[11px] uppercase tracking-wider text-on-surface-variant mb-3">
                  Leg & Pedestal Finish
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PLINTH_OPTIONS.map((opt) => (
                    <button
                      key={opt.name}
                      type="button"
                      onClick={() => setPlinth(opt.name)}
                      className={`flex items-center justify-center gap-2 py-2.5 px-2 border transition-colors cursor-pointer ${
                        plinth === opt.name
                          ? 'border-secondary bg-surface-container-low text-on-surface font-medium'
                          : 'border-outline-variant/40 text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: opt.hex }}
                      />
                      <span className="font-label-caps text-[10px] uppercase tracking-wider truncate">
                        {opt.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/30 space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary block">
                    Estimated Custom Price
                  </span>
                  <span className="font-label-caps text-[11px] text-on-surface-variant">
                    Made in India · Lead Time: {sofa.leadTime}
                  </span>
                </div>
                <span className="font-title-editorial text-[28px] text-on-surface tabular-nums">
                  ₹{estimatedPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleCommission}
                  className="flex-1 py-3.5 px-6 bg-primary text-on-primary hover:bg-secondary font-label-caps text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Book Custom Order
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-surface-container-high text-on-surface hover:bg-surface-variant font-label-caps text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  {savedNotice ? (
                    <>
                      <Check className="w-4 h-4 text-secondary" />
                      <span>Saved to Dossier</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4 text-secondary" />
                      <span>Save Spec</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
