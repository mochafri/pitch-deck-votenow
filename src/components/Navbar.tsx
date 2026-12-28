import { useState } from 'react';
import { ArrowDown, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/pitchData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  logoDataUrl?: string;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ activeSection, scrollProgress, logoDataUrl, onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b-2 border-light-primary shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <a
          href="#cover"
          onClick={(e) => handleNavClick(e, 'cover')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-sm"
        >
          <BrandMark size={28} logoDataUrl={logoDataUrl} />
          <div className="leading-tight">
            <span className="font-label text-sm font-bold text-light-primary block leading-none">
              PT Bentang Inspira Teknologi
            </span>
            <span className="font-label text-[11px] font-medium text-light-on-surface-variant block mt-0.5">
              Solusi Pilkades Digital
            </span>
          </div>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'overview' && (activeSection === 'kapabilitas' || activeSection === 'tantangan')) ||
              (item.id === 'solusi' && activeSection === 'votenow') ||
              (item.id === 'proses' && activeSection === 'dukungan') ||
              (item.id === 'pengalaman' && (activeSection === 'kualitas' || activeSection === 'keunggulan'));

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
                  isActive
                    ? 'text-light-secondary border-light-secondary'
                    : 'text-light-primary border-transparent hover:text-light-secondary hover:border-light-secondary/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#kontak"
            onClick={(e) => handleNavClick(e, 'kontak')}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-light-secondary text-light-on-secondary border-2 border-light-primary font-label text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-light-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Hubungi Kami</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-accent-amber-soft transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="h-[3px] w-full bg-light-surface-container-high/70 overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-light-secondary via-accent-cobalt to-accent-amber transition-transform duration-300 origin-left"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="lg:hidden border-t-2 border-light-primary bg-light-surface px-4 py-3 grid grid-cols-2 gap-2"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`px-3 py-2.5 rounded-md border text-sm font-label font-semibold transition-colors ${
                activeSection === item.id
                  ? 'bg-accent-cobalt-soft border-light-primary text-light-primary'
                  : 'bg-light-surface-container-lowest border-light-outline-variant text-light-primary hover:border-light-primary'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
