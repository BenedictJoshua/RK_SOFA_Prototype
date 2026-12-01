import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ChevronDown,
  Home,
  Instagram,
  Layers,
  MapPin,
  MessageSquare,
  Package,
  ParkingSquare,
  Phone,
  PhoneCall,
  ShieldCheck,
  Store,
  Upload,
  Wine,
} from 'lucide-react';
import {
  ATELIER_LOCATIONS,
  BESPOKE_FAQS,
  MAP_FALLBACK_URL,
  STORE_INFO,
} from '../data/catalog';
import type {
  CommissionSubmission,
  SwatchTrunkOrder,
} from '../types/rksofa';
import { ResilientImage } from './ResilientImage';

interface ContactViewProps {
  initialPrefillNotes?: string;
  onRecordCommission: (commission: CommissionSubmission) => void;
  onRecordTrunkOrder: (order: SwatchTrunkOrder) => void;
}

const CLIENT_CAPACITIES = [
  { value: 'homeowner', label: 'Homeowner' },
  { value: 'interior-designer', label: 'Interior Designer' },
  { value: 'architect', label: 'Architect' },
  { value: 'builder', label: 'Builder / Villa' },
] as const;

const CONSULTATION_MODALITIES = [
  {
    value: 'in-person',
    label: 'Guntur Showroom',
    sub: 'Gorantla Kakani Rd',
    icon: Store,
  },
  {
    value: 'on-site',
    label: 'Home Measurement',
    sub: 'Guntur · VJA · TNL · HYD',
    icon: Home,
  },
  {
    value: 'virtual-3d',
    label: 'WhatsApp Video Call',
    sub: 'Live Shade Selection',
    icon: Box,
  },
] as const;

const MATERIAL_AFFINITIES = [
  'Camel & Mocha PU Leather',
  'Textured Ivory Bouclé',
  'Bar Stool Royal Velvet',
  'All-Season Woven Linen',
  'Brushed Gold & Matte Bases',
] as const;

export function ContactView({
  initialPrefillNotes,
  onRecordCommission,
  onRecordTrunkOrder,
}: ContactViewProps) {
  // Live IST Clock
  const [istClock, setIstClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeIst = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setIstClock(`GUNTUR · VIJAYAWADA · TENALI · HYDERABAD · ${timeIst.toUpperCase()} IST`);
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  const notesRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [clientTitle, setClientTitle] = useState('Mr');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCity, setClientCity] = useState('Guntur');
  const [clientCapacity, setClientCapacity] = useState('homeowner');
  const [archetype, setArchetype] = useState('modular-sectional');
  const [dimensions, setDimensions] = useState('');
  const [modality, setModality] = useState('in-person');
  const [notes, setNotes] = useState(initialPrefillNotes ?? '');
  const [attachments, setAttachments] = useState<string[]>([]);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialPrefillNotes) {
      setNotes(initialPrefillNotes);
    }
  }, [initialPrefillNotes]);

  const [activeAtelierId, setActiveAtelierId] = useState<
    'guntur' | 'vijayawada-tenali' | 'hyderabad'
  >('guntur');
  const activeAtelier =
    ATELIER_LOCATIONS.find((a) => a.id === activeAtelierId) ??
    ATELIER_LOCATIONS[0];

  // Swatch Trunk Form State
  const [swatchName, setSwatchName] = useState('');
  const [swatchPhone, setSwatchPhone] = useState('');
  const [swatchAddress, setSwatchAddress] = useState('');
  const [swatchCity, setSwatchCity] = useState('Guntur, Andhra Pradesh');
  const [affinities, setAffinities] = useState<string[]>([
    'Camel & Mocha PU Leather',
    'Bar Stool Royal Velvet',
  ]);
  const [swatchRef, setSwatchRef] = useState<string | null>(null);

  const prefillLocation = (locationName: string) => {
    const prefix = `Requesting consultation for ${locationName}. `;
    setNotes((prev) =>
      prev.startsWith(prefix) ? prev : `${prefix}${prev}`
    );
    notesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    notesRef.current?.focus();
  };

  const handleCommissionSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;
    const reference = `#RK-GNT-${Math.floor(1000 + Math.random() * 9000)}`;
    onRecordCommission({
      reference,
      clientTitle,
      clientName: clientName.trim(),
      email: clientEmail.trim() || 'Phone/WhatsApp Follow-up',
      phone: clientPhone.trim(),
      capacity: `${clientCapacity} (${clientCity})`,
      archetype,
      dimensions: dimensions || 'Site measurement requested',
      modality,
      notes,
      attachments,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setSubmittedRef(reference);
  };

  const toggleAffinity = (label: string) => {
    setAffinities((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleSwatchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!swatchName.trim() || !swatchPhone.trim() || !swatchAddress.trim()) {
      return;
    }
    const ref = `#SW-${Math.floor(1000 + Math.random() * 9000)}`;
    onRecordTrunkOrder({
      reference: ref,
      recipient: swatchName.trim(),
      email: swatchPhone.trim(),
      address: `${swatchAddress.trim()}, ${swatchCity.trim()}`,
      affinities,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setSwatchRef(ref);
    setSwatchName('');
    setSwatchPhone('');
    setSwatchAddress('');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Section Narrative & Concierge Quick Bar */}
      <section className="relative w-full overflow-hidden bg-surface pb-12 pt-6">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-outline-variant/30">
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.24em]">
                RK SOFA GUNTUR · MADE IN INDIA
              </span>
              <span aria-hidden="true" className="text-secondary">
                ·
              </span>
              <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider">
                {STORE_INFO.instagramHandle}
              </span>
            </div>
            <div className="flex items-center gap-4 text-on-surface-variant">
              <span className="font-label-caps text-[11px] text-on-surface font-medium tabular-nums">
                {istClock || 'GUNTUR · VIJAYAWADA · TENALI · HYDERABAD · IST'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 items-end">
            <div className="lg:col-span-8 space-y-3">
              <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.28em] block">
                SHOWROOM VISITS &amp; HOME MEASUREMENTS
              </span>
              <h1 className="font-display-hero text-[36px] md:text-[64px] text-on-surface tracking-tight leading-tight">
                Begin Your Custom Sofa Order
              </h1>
              <p className="font-body-lg text-[16px] text-on-surface-variant max-w-2xl pt-2 font-light leading-relaxed">
                Visit our flagship store on Gorantla Kakani Road, Guntur—or schedule a doorstep measurement and colour palette consultation across Guntur, Vijayawada, Tenali, and up to Hyderabad.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-end lg:items-end">
              <div className="p-6 bg-surface-container-low border border-outline-variant/25 w-full max-w-md space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-[10px] uppercase text-secondary tracking-widest">
                    GUNTUR STORE ADDRESS
                  </span>
                  <span className="font-label-caps text-[10px] text-outline">
                    MADE IN INDIA
                  </span>
                </div>
                <p className="font-body-md text-[14px] text-on-surface font-medium leading-relaxed">
                  {STORE_INFO.storeAddress}
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-outline-variant/25">
                  <span className="font-label-caps text-[11px] text-secondary tabular-nums">
                    Call: {STORE_INFO.phoneRaw}
                  </span>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label-caps text-[11px] text-on-surface hover:text-secondary transition-colors"
                  >
                    {STORE_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Concierge Quick Action Bar */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* WhatsApp */}
            <div className="bg-surface-container-lowest p-6 border border-outline-variant/25 transition-shadow duration-200 hover:shadow-md flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.2em]">
                  WHATSAPP DIRECT
                </span>
                <span className="font-label-caps text-[10px] uppercase bg-secondary-fixed/45 text-on-secondary-fixed px-2.5 py-0.5 tracking-wider">
                  Active
                </span>
              </div>
              <div>
                <h2 className="font-headline-sm text-[22px] text-on-surface mb-1">
                  WhatsApp Room Photos
                </h2>
                <p className="font-body-md text-[14px] text-on-surface-variant mb-6 font-light leading-relaxed">
                  Send your living room, home theatre, or bar counter photos for instant sizing advice and colour suggestions.
                </p>
              </div>
              <div className="pt-2">
                <a
                  className="w-full inline-flex items-center justify-between px-6 py-3 bg-primary text-on-primary hover:bg-secondary transition-colors duration-200"
                  href={STORE_INFO.whatsappHref}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="font-label-caps text-[11px] uppercase tracking-[0.2em]">
                    Message on WhatsApp
                  </span>
                  <MessageSquare className="w-4 h-4" />
                </a>
                <span className="block text-center font-label-caps text-[10px] text-outline mt-2 tracking-wider tabular-nums">
                  {STORE_INFO.phoneDisplay}
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-surface-container-low p-6 border border-outline-variant/25 transition-shadow duration-200 hover:shadow-md flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4">
                <PhoneCall className="w-4 h-4 text-secondary" />
                <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.2em]">
                  SHOWROOM HELPLINE
                </span>
              </div>
              <div>
                <h2 className="font-headline-sm text-[22px] text-on-surface mb-1">
                  Call Guntur Showroom
                </h2>
                <p className="font-body-md text-[14px] text-on-surface-variant mb-6 font-light leading-relaxed">
                  Speak directly with our custom furniture team for pricing, bar stool options, or home measurement bookings.
                </p>
              </div>
              <div className="space-y-2 pt-2">
                <a
                  className="w-full inline-flex items-center justify-between px-6 py-3 bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-200"
                  href={STORE_INFO.phoneHref}
                >
                  <span className="font-label-caps text-[11px] uppercase tracking-[0.2em] tabular-nums">
                    Call {STORE_INFO.phoneRaw}
                  </span>
                  <Phone className="w-4 h-4" />
                </a>
                <span className="block text-center font-label-caps text-[10px] text-outline tracking-wider tabular-nums">
                  10:00 AM – 8:30 PM IST (Daily)
                </span>
              </div>
            </div>

            {/* Instagram Showcase */}
            <div className="bg-surface-container-low p-6 border border-outline-variant/25 transition-shadow duration-200 hover:shadow-md flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4">
                <Instagram className="w-4 h-4 text-secondary" />
                <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.2em]">
                  INSTAGRAM PORTFOLIO
                </span>
              </div>
              <div>
                <h2 className="font-headline-sm text-[22px] text-on-surface mb-1">
                  Follow {STORE_INFO.instagramHandle}
                </h2>
                <p className="font-body-md text-[14px] text-on-surface-variant mb-6 font-light leading-relaxed">
                  Watch daily customer deliveries, home theatre recliners, custom bar stools, and colour transformations in Guntur &amp; Vijayawada.
                </p>
              </div>
              <div className="space-y-2 pt-2">
                <a
                  className="w-full inline-flex items-center justify-between px-6 py-3 bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-200"
                  href={STORE_INFO.instagramUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="font-label-caps text-[11px] uppercase tracking-[0.2em]">
                    Open Instagram
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="block text-center font-label-caps text-[10px] text-outline tracking-wider">
                  Instagram: {STORE_INFO.instagramHandle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Split Screen: Custom Inquiry Form + Store & Service Regions */}
      <section className="w-full bg-surface-container-low py-20" id="commission-form">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Custom Order Form */}
            <div className="lg:col-span-7 bg-surface p-6 md:p-12 border border-outline-variant/25 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30 mb-8">
                <div>
                  <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.24em] block">
                    CUSTOM ORDER BRIEF
                  </span>
                  <h2 className="font-headline-md text-[28px] md:text-[32px] text-on-surface mt-1">
                    Request Quote or Site Visit
                  </h2>
                </div>
                <div className="hidden sm:block text-right">
                  <span className="font-label-caps text-[10px] text-outline block">
                    DIRECT NUMBER
                  </span>
                  <span className="font-label-caps text-[12px] text-on-surface font-medium tabular-nums">
                    {STORE_INFO.phoneRaw}
                  </span>
                </div>
              </div>

              <form className="space-y-6" onSubmit={handleCommissionSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-3">
                    <label
                      className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                      htmlFor="client-title"
                    >
                      Title
                    </label>
                    <select
                      id="client-title"
                      value={clientTitle}
                      onChange={(e) => setClientTitle(e.target.value)}
                      className="w-full bg-transparent border-b border-outline/40 py-2.5 text-on-surface font-body-md focus:outline-none focus:border-on-surface cursor-pointer"
                    >
                      <option value="Mr">Mr.</option>
                      <option value="Mrs">Mrs.</option>
                      <option value="Ms">Ms.</option>
                      <option value="Dr">Dr.</option>
                    </select>
                  </div>
                  <div className="md:col-span-5">
                    <label
                      className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                      htmlFor="client-name"
                    >
                      Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-transparent border-b border-outline/40 py-2.5 text-on-surface font-body-md focus:outline-none focus:border-on-surface placeholder:text-outline/50"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label
                      className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                      htmlFor="client-city"
                    >
                      Service City *
                    </label>
                    <select
                      id="client-city"
                      value={clientCity}
                      onChange={(e) => setClientCity(e.target.value)}
                      className="w-full bg-transparent border-b border-outline/40 py-2.5 text-on-surface font-body-md focus:outline-none focus:border-on-surface cursor-pointer"
                    >
                      <option value="Guntur">Guntur</option>
                      <option value="Vijayawada">Vijayawada</option>
                      <option value="Tenali">Tenali &amp; Surrounding</option>
                      <option value="Amaravati / Mangalagiri">
                        Amaravati / Mangalagiri
                      </option>
                      <option value="Hyderabad">Hyderabad</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                      htmlFor="client-phone"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91 98000 00000"
                      className="w-full bg-transparent border-b border-outline/40 py-2.5 text-on-surface font-body-md focus:outline-none focus:border-on-surface placeholder:text-outline/50"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                      htmlFor="client-email"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full bg-transparent border-b border-outline/40 py-2.5 text-on-surface font-body-md focus:outline-none focus:border-on-surface placeholder:text-outline/50"
                    />
                  </div>
                </div>

                <div>
                  <span className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-3">
                    Client Type
                  </span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {CLIENT_CAPACITIES.map((cap) => {
                      const active = clientCapacity === cap.value;
                      return (
                        <button
                          key={cap.value}
                          type="button"
                          onClick={() => setClientCapacity(cap.value)}
                          className={`p-3 text-center font-label-caps text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
                          }`}
                        >
                          {cap.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                      htmlFor="project-type"
                    >
                      Furniture Customisation Type
                    </label>
                    <select
                      id="project-type"
                      value={archetype}
                      onChange={(e) => setArchetype(e.target.value)}
                      className="w-full bg-transparent border-b border-outline/40 py-2.5 text-on-surface font-body-md focus:outline-none focus:border-on-surface cursor-pointer"
                    >
                      <option value="modular-sectional">
                        L-Shape / Curved Sectional Sofa
                      </option>
                      <option value="home-theatre">
                        Motorized Home Theatre Recliners &amp; Bed
                      </option>
                      <option value="bar-stools">
                        Custom Bar Stools &amp; Bar Lounge Chairs
                      </option>
                      <option value="total-home">
                        Complete Home Furniture Package
                      </option>
                      <option value="color-reupholstery">
                        Custom Colour Palette &amp; Sizing Order
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                      htmlFor="target-dimensions"
                    >
                      Preferred Dimensions or Seating Count
                    </label>
                    <input
                      id="target-dimensions"
                      type="text"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="e.g. 10ft × 7ft L-Shape / 4 Bar Stools"
                      className="w-full bg-transparent border-b border-outline/40 py-2.5 text-on-surface font-body-md focus:outline-none focus:border-on-surface placeholder:text-outline/50"
                    />
                  </div>
                </div>

                <div>
                  <span className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-3">
                    Preferred Consultation Mode
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {CONSULTATION_MODALITIES.map((mod) => {
                      const Icon = mod.icon;
                      const active = modality === mod.value;
                      return (
                        <button
                          key={mod.value}
                          type="button"
                          onClick={() => setModality(mod.value)}
                          className={`p-3.5 text-left border transition-colors cursor-pointer ${
                            active
                              ? 'bg-secondary-fixed/50 border-secondary'
                              : 'bg-surface-container-low border-transparent hover:border-outline-variant'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className="w-4 h-4 text-secondary" />
                            <span className="font-label-caps text-[10px] uppercase text-on-surface font-semibold tracking-wider">
                              {mod.label}
                            </span>
                          </div>
                          <span className="font-label-caps text-[10px] text-outline block">
                            {mod.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    className="block font-label-caps text-[11px] uppercase text-secondary tracking-widest mb-2"
                    htmlFor="project-notes"
                  >
                    Colour Palette &amp; Room Notes
                  </label>
                  <textarea
                    ref={notesRef}
                    id="project-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention preferred sofa/bar stool colours, PU leather or bouclé fabric, recliner features, or your home address in Guntur / Vijayawada / Tenali / Hyderabad..."
                    className="w-full bg-transparent border-b border-outline/40 py-2 text-on-surface font-body-md focus:outline-none focus:border-on-surface placeholder:text-outline/50"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-6 bg-surface-container-low border border-dashed border-outline-variant/60 text-center hover:bg-surface-variant/40 transition-colors cursor-pointer"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.dwg,.dxf,.jpg,.png"
                    className="hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files ?? []).map(
                        (f) => f.name
                      );
                      if (files.length > 0) {
                        setAttachments((prev) => [...prev, ...files]);
                      }
                    }}
                  />
                  <Upload className="w-6 h-6 text-secondary mx-auto mb-2" />
                  <span className="font-label-caps text-[12px] uppercase tracking-wider text-on-surface font-medium block">
                    Attach Room Photos, Floor Plans or Reference Shades
                  </span>
                  <span className="font-label-caps text-[10px] text-outline block mt-1">
                    Accepts JPG, PNG, PDF, or CAD drawings
                  </span>
                  {attachments.length > 0 && (
                    <span className="font-label-caps text-[10px] text-secondary block mt-2">
                      Attached: {attachments.join(', ')}
                    </span>
                  )}
                </button>

                <div className="pt-2 space-y-4">
                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-on-primary hover:bg-secondary font-label-caps text-[11px] uppercase tracking-[0.24em] transition-colors duration-200 flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <span>Submit Custom Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="flex items-center justify-center gap-2 text-center text-outline">
                    <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
                    <span className="font-label-caps text-[10px] tracking-wider">
                      Our Guntur workshop team will respond via {STORE_INFO.phoneRaw} with pricing &amp; site visit slots.
                    </span>
                  </div>
                </div>
              </form>

              {submittedRef && (
                <div className="mt-6 p-6 bg-secondary-fixed/35 border border-secondary text-on-surface">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-title-editorial text-[18px] font-medium">
                        Custom Inquiry Received
                      </h3>
                      <p className="font-body-md text-[14px] text-on-surface-variant mt-1">
                        Reference {submittedRef} logged with our Guntur showroom ({STORE_INFO.phoneRaw}). We will call you shortly.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Store & Service Regions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.24em] block">
                  SHOWROOM &amp; OPERATING REGIONS
                </span>
                <h2 className="font-headline-md text-[30px] md:text-[32px] text-on-surface">
                  Visit Guntur or Book Regional Visit
                </h2>
                <p className="font-body-md text-[14px] text-on-surface-variant font-light leading-relaxed">
                  All furniture is handcrafted in India at our Guntur workshop. We serve Guntur, Vijayawada, Tenali &amp; surrounding towns, and up to Hyderabad.
                </p>
              </div>

              {ATELIER_LOCATIONS.map((salon) => (
                <div
                  key={salon.id}
                  className={`bg-surface p-6 space-y-4 border ${
                    salon.featured
                      ? 'border-secondary/60 shadow-sm'
                      : 'border-outline-variant/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-label-caps text-[10px] uppercase text-secondary tracking-widest block">
                        {salon.tag}
                      </span>
                      <h3 className="font-headline-sm text-[22px] text-on-surface mt-1">
                        {salon.name}
                      </h3>
                    </div>
                    <span className="font-label-caps text-[10px] px-2.5 py-1 bg-surface-container-high text-on-surface tracking-wider whitespace-nowrap shrink-0">
                      MADE IN INDIA
                    </span>
                  </div>

                  <div className="space-y-1 font-body-md text-[14px] text-on-surface-variant font-light">
                    <p className="text-on-surface font-medium">
                      {salon.addressLine1}
                    </p>
                    <p>{salon.addressLine2}</p>
                    <p className="text-outline text-[10px] font-label-caps tracking-wider pt-1">
                      {salon.hours}
                    </p>
                  </div>

                  {salon.image && (
                    <div className="relative overflow-hidden w-full h-44 bg-surface-container">
                      <ResilientImage
                        src={salon.image}
                        fallbackSrc={salon.fallbackImage}
                        alt={salon.imageAlt ?? salon.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2 bg-surface/92 px-3 py-1 font-label-caps text-[10px] tracking-widest uppercase text-on-surface">
                        {salon.facadeLabel}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <a
                      href={salon.phoneHref}
                      className="font-label-caps text-[11px] text-secondary uppercase tracking-widest hover:text-on-surface transition-colors tabular-nums"
                    >
                      {salon.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => prefillLocation(salon.name)}
                      className="font-label-caps text-[10px] uppercase text-primary border-b border-primary hover:text-secondary hover:border-secondary pb-0.5 tracking-wider transition-colors cursor-pointer"
                    >
                      Book Visit
                    </button>
                  </div>
                </div>
              ))}

              <div className="p-6 bg-surface border border-outline-variant/30">
                <span className="font-label-caps text-[10px] uppercase text-secondary tracking-widest block mb-4">
                  SHOWROOM FACILITIES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <ParkingSquare className="w-4 h-4 text-secondary shrink-0" />
                    <span className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                      Easy Parking
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wine className="w-4 h-4 text-secondary shrink-0" />
                    <span className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                      Bar Stool Trials
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-secondary shrink-0" />
                    <span className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                      250+ Shade Cards
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Location & Service Corridor View */}
      <section className="w-full bg-surface py-16">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between pb-4 mb-8 border-b border-outline-variant/30 gap-4">
            <div>
              <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.24em] block">
                STORE LOCATION &amp; COVERAGE
              </span>
              <h2 className="font-headline-md text-[30px] text-on-surface mt-1">
                {activeAtelier.coordinatesLabel}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {ATELIER_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveAtelierId(loc.id)}
                  className={`px-3.5 py-2 font-label-caps text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                    activeAtelierId === loc.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'
                  }`}
                >
                  {loc.id === 'guntur'
                    ? 'Guntur Store'
                    : loc.id === 'vijayawada-tenali'
                      ? 'Vijayawada & Tenali'
                      : 'Hyderabad'}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full h-96 overflow-hidden border border-outline-variant/30 shadow-sm bg-surface-container">
            <ResilientImage
              src={
                activeAtelierId === 'guntur'
                  ? MAP_FALLBACK_URL
                  : activeAtelier.image ?? MAP_FALLBACK_URL
              }
              fallbackSrc={activeAtelier.fallbackImage}
              alt={`${activeAtelier.name} location view`}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 left-6 bg-surface/95 backdrop-blur-md p-5 max-w-sm shadow-md border border-outline-variant/40">
              <span className="font-label-caps text-[10px] uppercase text-secondary tracking-widest flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                STORE &amp; SERVICE DOSSIER
              </span>
              <p className="font-label-caps text-[12px] font-semibold text-on-surface mt-1.5 uppercase">
                {activeAtelier.entranceTitle}
              </p>
              <p className="font-body-md text-[12px] text-on-surface-variant mt-1 leading-relaxed">
                {activeAtelier.entranceNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Colour Palette & Swatch Request Widget */}
      <section
        className="w-full bg-primary text-on-primary py-20"
        id="swatch-trunk-section"
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-label-caps text-[10px] uppercase text-secondary-fixed tracking-[0.28em] block">
                COLOUR PALETTE CONSULTATION
              </span>
              <h2 className="font-headline-lg text-[36px] md:text-[44px] text-on-primary tracking-tight leading-tight">
                Request Our Shade Books at Your Residence
              </h2>
              <p className="font-body-lg text-[16px] text-primary-fixed-dim font-light leading-relaxed">
                Compare PU leather, bouclé, velvet, and linen shades against your walls, flooring, and curtains—available across Guntur, Vijayawada, Tenali, and Hyderabad.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-secondary-fixed" />
                  <span className="font-label-caps text-[10px] tracking-widest uppercase text-on-primary">
                    250+ Custom Colours
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-secondary-fixed" />
                  <span className="font-label-caps text-[10px] tracking-widest uppercase text-on-primary tabular-nums">
                    Helpline: {STORE_INFO.phoneRaw}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-primary-container p-6 md:p-12 border border-outline/30">
              <form className="space-y-4" onSubmit={handleSwatchSubmit}>
                <span className="font-label-caps text-[10px] uppercase text-secondary-fixed tracking-widest block">
                  SHADE BOOK &amp; MEASUREMENT REQUEST
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    className="bg-surface/5 border-b border-outline/50 py-3 px-3 text-on-primary font-body-md text-[14px] focus:outline-none focus:border-secondary-fixed placeholder:text-outline/70"
                    placeholder="Your Full Name *"
                    required
                    type="text"
                    value={swatchName}
                    onChange={(e) => setSwatchName(e.target.value)}
                  />
                  <input
                    className="bg-surface/5 border-b border-outline/50 py-3 px-3 text-on-primary font-body-md text-[14px] focus:outline-none focus:border-secondary-fixed placeholder:text-outline/70"
                    placeholder="Phone / WhatsApp Number *"
                    required
                    type="tel"
                    value={swatchPhone}
                    onChange={(e) => setSwatchPhone(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    className="bg-surface/5 border-b border-outline/50 py-3 px-3 text-on-primary font-body-md text-[14px] focus:outline-none focus:border-secondary-fixed placeholder:text-outline/70"
                    placeholder="Street Address / Villa / Apartment *"
                    required
                    type="text"
                    value={swatchAddress}
                    onChange={(e) => setSwatchAddress(e.target.value)}
                  />
                  <input
                    className="bg-surface/5 border-b border-outline/50 py-3 px-3 text-on-primary font-body-md text-[14px] focus:outline-none focus:border-secondary-fixed placeholder:text-outline/70"
                    placeholder="Guntur / Vijayawada / Tenali / Hyderabad"
                    required
                    type="text"
                    value={swatchCity}
                    onChange={(e) => setSwatchCity(e.target.value)}
                  />
                </div>

                <div className="pt-2">
                  <span className="font-label-caps text-[10px] text-outline uppercase tracking-wider block mb-2">
                    Preferred Shades &amp; Materials
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {MATERIAL_AFFINITIES.map((label) => {
                      const active = affinities.includes(label);
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => toggleAffinity(label)}
                          className={`px-3 py-1.5 text-[11px] font-label-caps uppercase tracking-wider transition-colors cursor-pointer ${
                            active
                              ? 'bg-secondary-fixed text-on-secondary-fixed'
                              : 'bg-surface/10 text-on-primary hover:bg-surface/20'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 bg-secondary text-on-secondary hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-caps text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 cursor-pointer"
                  >
                    Book Swatch Visit
                  </button>
                  <span className="font-label-caps text-[10px] text-outline tracking-wider">
                    Serving Guntur, Vijayawada, Tenali &amp; Hyderabad
                  </span>
                </div>
              </form>

              {swatchRef && (
                <div className="mt-4 p-4 bg-secondary/30 text-on-primary font-body-md text-[13px]">
                  Your swatch visit ({swatchRef}) is booked. Our Guntur team will reach out from {STORE_INFO.phoneRaw}.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Frequently Asked Questions */}
      <section className="w-full bg-surface py-20">
        <div className="max-w-[1600px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              <span className="font-label-caps text-[10px] uppercase text-secondary tracking-[0.24em] block">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="font-headline-md text-[30px] md:text-[32px] text-on-surface">
                Customisation &amp; Regional Delivery
              </h2>
              <p className="font-body-md text-[14px] text-on-surface-variant font-light leading-relaxed">
                Details on our Made in India construction, bar stool &amp; sofa customisation, colour palettes, and delivery across Guntur, Vijayawada, Tenali &amp; Hyderabad.
              </p>
              <div className="pt-3">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-label-caps text-[10px] uppercase tracking-widest text-secondary hover:text-on-surface transition-colors tabular-nums"
                >
                  <span>Call {STORE_INFO.phoneRaw}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {BESPOKE_FAQS.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="bg-surface-container-low p-6 border border-outline-variant/25"
                >
                  <details className="group" open={idx === 0}>
                    <summary className="flex justify-between items-center cursor-pointer list-none gap-4">
                      <span className="font-headline-sm text-[18px] text-on-surface font-normal">
                        {faq.question}
                      </span>
                      <ChevronDown className="w-5 h-5 text-secondary transition-transform group-open:rotate-180 shrink-0" />
                    </summary>
                    <div className="mt-4 pt-4 border-t border-outline-variant/30 font-body-md text-[14px] text-on-surface-variant font-light leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
