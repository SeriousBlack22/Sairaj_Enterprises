import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/sairajData';
import { SairajLogo } from './SairajLogo';

export type ActiveView =
  | 'overview'
  | 'heritage'
  | 'works'
  | 'transformations'
  | 'footprint'
  | 'estimator'
  | 'gallery';

interface NavbarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onOpenInquiry: () => void;
}

export const NAV_VIEWS: Array<{ id: ActiveView; label: string; shortLabel: string }> = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview' },
  { id: 'heritage', label: 'Heritage', shortLabel: 'Heritage' },
  { id: 'works', label: 'Selected Works', shortLabel: 'Works' },
  { id: 'transformations', label: 'Transformations', shortLabel: 'Before/After' },
  { id: 'footprint', label: 'Satisfied Customers', shortLabel: 'Customers' },
  { id: 'estimator', label: 'Estimator', shortLabel: 'Estimator' },
  { id: 'gallery', label: 'Site Gallery', shortLabel: 'Gallery' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onSelectView,
  onOpenInquiry,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightHeader =
    scrolled ||
    activeView === 'heritage' ||
    activeView === 'transformations' ||
    activeView === 'estimator';

  const handleNav = (view: ActiveView) => {
    setMobileOpen(false);
    onSelectView(view);
  };

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-[#FAF9F6]/96 backdrop-blur-xl border-b border-[#0B2C59]/12 py-2.5 shadow-md shadow-[#071A36]/8'
          : 'bg-[#071A36]/90 backdrop-blur-xl border-b border-white/10 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Logo -> Returns to Overview */}
        <button
          onClick={() => handleNav('overview')}
          className="flex items-center shrink-0 group cursor-pointer"
          aria-label="Go to Overview"
        >
          <SairajLogo
            variant={isLightHeader ? 'light' : 'dark'}
            className="h-9 sm:h-11 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>

        {/* Desktop View Tabs */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_VIEWS.filter((v) => v.id !== 'overview').map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap text-xs font-semibold tracking-[0.11em] uppercase transition-colors relative py-1.5 cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:transition-all after:duration-300 ${
                  active
                    ? isLightHeader
                      ? 'text-[#1496A8] after:w-full after:bg-[#1496A8]'
                      : 'text-[#2CC5D8] after:w-full after:bg-[#2CC5D8]'
                    : isLightHeader
                    ? 'text-[#0B2C59]/75 hover:text-[#1496A8] after:w-0 hover:after:w-full after:bg-[#1496A8]'
                    : 'text-[#F4F7FB]/85 hover:text-[#2CC5D8] after:w-0 hover:after:w-full after:bg-[#2CC5D8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Primary CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            onClick={onOpenInquiry}
            className="whitespace-nowrap inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1496A8] hover:bg-[#0E7F8F] text-white text-xs font-bold tracking-[0.1em] uppercase transition-all shadow-lg shadow-[#1496A8]/25 cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Engage Us</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1496A8] text-white text-[11px] font-bold uppercase tracking-wider shadow-md"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className={`p-2 rounded-lg border cursor-pointer ${
              isLightHeader
                ? 'border-[#0B2C59]/20 bg-[#EFF4F9] text-[#0B2C59]'
                : 'border-white/20 bg-white/10 text-[#F4F7FB]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Quick View Pill Strip (Always reachable in 1 tap!) */}
      <div
        className={`lg:hidden border-t mt-2 pt-2 pb-1 px-4 flex overflow-x-auto no-scrollbar gap-2 ${
          isLightHeader ? 'border-[#0B2C59]/10' : 'border-white/10'
        }`}
      >
        {NAV_VIEWS.map((item) => {
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-all cursor-pointer ${
                active
                  ? 'bg-[#1496A8] text-white shadow-sm'
                  : isLightHeader
                  ? 'bg-[#EFF4F9] text-[#0B2C59]/80 border border-[#0B2C59]/12'
                  : 'bg-[#0B2C59]/80 text-[#E2EBF5] border border-white/12'
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Mobile Full Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#071A36]/98 backdrop-blur-xl border-b border-[#2CC5D8]/25 px-5 py-5 space-y-4 shadow-2xl">
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_VIEWS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3.5 py-3 rounded-xl border text-xs font-semibold uppercase tracking-wider text-center cursor-pointer ${
                    active
                      ? 'bg-[#1496A8] border-[#2CC5D8] text-white'
                      : 'bg-[#0B2C59]/80 border-white/12 text-[#F4F7FB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-bold uppercase tracking-wider"
            >
              <MessageSquare className="w-4 h-4 text-[#2CC5D8]" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1496A8] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Engage Us</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
