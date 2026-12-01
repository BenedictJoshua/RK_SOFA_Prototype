import { useState } from 'react';
import { Menu, Phone, User, X } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import type { PageRoute } from '../types/rksofa';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenDossier: () => void;
  dossierCount: number;
}

const NAV_ITEMS: { route: PageRoute; label: string; sectionId?: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'collections', label: 'Collections' },
  {
    route: 'bespoke-customisation',
    label: 'Bespoke Customisation',
    sectionId: 'bespoke-atelier',
  },
  {
    route: 'atelier-craft',
    label: 'Project Videos',
    sectionId: 'atelier-craft',
  },
  { route: 'contact', label: 'Contact' },
];

export function Header({
  activeRoute,
  onNavigate,
  onOpenDossier,
  dossierCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/25 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-20 max-w-[1600px] mx-auto px-6 md:px-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3.5 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary cursor-pointer"
          aria-label="RK SOFA Home"
        >
          <svg
            className="h-8 w-8 text-primary shrink-0"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="1.5"
              y="1.5"
              width="37"
              height="37"
              stroke="#725B38"
              strokeWidth="1.2"
            />
            <path
              d="M11 28V12H17.5C20.2 12 22 13.6 22 16C22 18.1 20.5 19.6 18.2 20L22.5 28M11 20.2H17.2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="square"
            />
            <path
              d="M25.5 12V28M31 12L25.5 19.5L31.5 28"
              stroke="#725B38"
              strokeWidth="1.5"
              strokeLinecap="square"
            />
          </svg>
          <span className="font-title-editorial text-[18px] uppercase text-on-surface leading-none tracking-[0.18em] whitespace-nowrap shrink-0">
            RK SOFA
          </span>
        </button>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          className="hidden xl:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route, item.sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label-caps text-[11px] uppercase tracking-[0.18em] whitespace-nowrap shrink-0 py-2 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                  isActive
                    ? 'text-primary font-medium border-b border-secondary'
                    : 'text-on-surface-variant hover:text-on-surface font-medium border-b border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Direct Telephone, Primary Consultation Action & Client Dossier */}
        <div className="flex items-center gap-4 md:gap-5 shrink-0">
          <a
            href={STORE_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-2 font-label-caps text-[12px] text-on-surface-variant hover:text-on-surface tracking-wider transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-secondary" strokeWidth={1.75} />
            <span>{STORE_INFO.phoneRaw}</span>
          </a>

          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'commission-form')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary font-label-caps text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={onOpenDossier}
            className="relative w-10 h-10 rounded-full bg-primary text-on-primary hover:bg-secondary transition-colors flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            aria-label={`Open Client Dossier (${dossierCount} saved)`}
            title="Client Specification Dossier"
          >
            <User className="w-4 h-4" strokeWidth={1.75} />
            {dossierCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary text-on-secondary text-[10px] font-medium flex items-center justify-center tabular-nums">
                {dossierCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden w-10 h-10 flex items-center justify-center text-on-surface hover:text-secondary transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface border-t border-outline-variant/30 px-6 py-6 space-y-4 shadow-lg">
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route, item.sectionId)}
                  className={`text-left py-2.5 px-2 font-label-caps text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    isActive
                      ? 'text-primary font-semibold bg-surface-container-low'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-4 border-t border-outline-variant/30 flex flex-col gap-3">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-label-caps text-xs text-on-surface-variant tracking-wider py-1 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-secondary" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => handleLinkClick('contact', 'commission-form')}
              className="w-full py-3 bg-primary text-on-primary font-label-caps text-[11px] uppercase tracking-[0.18em] cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
