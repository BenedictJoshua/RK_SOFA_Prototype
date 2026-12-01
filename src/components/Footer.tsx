import { useState, type FormEvent } from 'react';
import { Check, Instagram } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export type FooterTopic =
  | 'journal'
  | 'archive'
  | 'private-client-services'
  | 'legal-privacy';

interface FooterProps {
  onOpenTopic: (topic: FooterTopic) => void;
}

export function Footer({ onOpenTopic }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-surface-container-low text-on-surface border-t border-outline-variant/25">
      <div className="max-w-[1600px] mx-auto px-6 md:px-16 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Column 1: Brand Manifesto */}
          <div className="lg:col-span-5 flex flex-col justify-between pr-0 lg:pr-6">
            <div className="space-y-5">
              <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.22em] block">
                Made in India · Guntur Workshop
              </span>
              <h2 className="font-headline-md text-[30px] md:text-[32px] text-on-surface leading-tight font-medium">
                Custom-built sofas, recliners, and bar stools tailored to your home.
              </h2>
              <p className="font-body-md text-[14px] text-on-surface-variant max-w-md leading-relaxed font-light">
                Handcrafted in India from seasoned hardwood framing and tailored upholstery palettes. Serving private residences and home theatres exclusively across Guntur, Vijayawada, Tenali, and up to Hyderabad.
              </p>
            </div>
            <div className="pt-8">
              <div className="flex flex-wrap items-center gap-5 text-on-surface-variant">
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label-caps text-[12px] text-secondary hover:text-primary transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{STORE_INFO.instagramHandle}</span>
                </a>
                <span aria-hidden="true" className="text-outline-variant">·</span>
                <span className="font-label-caps text-[12px]">Made in India</span>
                <span aria-hidden="true" className="text-outline-variant">·</span>
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-label-caps text-[12px] tabular-nums hover:text-primary transition-colors"
                >
                  {STORE_INFO.phoneRaw}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Catalogue & Swatch Updates */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-5">
            <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.22em] block">
              Catalogue & Swatch Dispatch
            </span>
            <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed font-light">
              Receive seasonal colour palettes, bar stool lookbooks, and home theatre project walkthroughs directly from our Guntur showroom.
            </p>
            {subscribed ? (
              <div className="p-4 bg-surface border border-secondary/40 flex items-center gap-3">
                <Check className="w-4 h-4 text-secondary shrink-0" />
                <span className="font-body-md text-[13px] text-on-surface">
                  Thank you. Our Guntur showroom desk will share our latest lookbook shortly.
                </span>
              </div>
            ) : (
              <form
                className="flex flex-col sm:flex-row gap-2 pt-2"
                onSubmit={handleSubmit}
              >
                <input
                  className="bg-transparent border-b border-outline/40 focus:border-on-surface text-on-surface font-body-md text-[14px] py-2.5 px-1 focus:outline-none flex-1 placeholder:text-outline/70 transition-colors"
                  placeholder="Your email or phone"
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email or phone for catalogue updates"
                />
                <button
                  className="bg-primary text-on-primary hover:bg-secondary font-label-caps text-[11px] uppercase tracking-[0.18em] px-6 py-2.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  type="submit"
                >
                  Request Lookbook
                </button>
              </form>
            )}
            <div className="pt-1">
              <span className="font-label-caps text-[10px] text-outline uppercase tracking-wider">
                Direct Showroom Line: {STORE_INFO.phoneRaw}
              </span>
            </div>
          </div>

          {/* Column 3: Store Location & Service Areas */}
          <div className="lg:col-span-3 flex flex-col space-y-5">
            <span className="font-label-caps text-[11px] uppercase text-secondary tracking-[0.22em] block">
              Showroom & Service Areas
            </span>
            <div className="space-y-4 font-body-md text-[14px] text-on-surface-variant">
              <div>
                <p className="font-medium text-on-surface font-label-caps text-[12px] uppercase tracking-wide">
                  Guntur Flagship Store
                </p>
                <p className="font-light leading-relaxed">
                  {STORE_INFO.storeAddress}
                </p>
              </div>
              <div>
                <p className="font-medium text-on-surface font-label-caps text-[12px] uppercase tracking-wide">
                  Operating Regions
                </p>
                <p className="font-light">
                  Guntur, Vijayawada, Tenali &amp; surrounding places, and Hyderabad
                </p>
              </div>
              <div>
                <p className="font-medium text-on-surface font-label-caps text-[12px] uppercase tracking-wide">
                  Instagram
                </p>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-light text-secondary hover:text-primary transition-colors"
                >
                  {STORE_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Archive Strip */}
        <div className="border-t border-outline/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-label-caps text-[10px] text-outline tracking-wider">
            © 2025 RK SOFA GUNTUR · MADE IN INDIA · ALL RIGHTS RESERVED.
          </span>
          <div className="flex flex-wrap items-center gap-6 md:gap-8 font-label-caps text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
            <button
              type="button"
              onClick={() => onOpenTopic('journal')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Craftsmanship
            </button>
            <button
              type="button"
              onClick={() => onOpenTopic('archive')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => onOpenTopic('private-client-services')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Delivery Regions
            </button>
            <button
              type="button"
              onClick={() => onOpenTopic('legal-privacy')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Warranty & Privacy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
