import { useEffect, useState } from 'react';
import {
  X,
  Phone,
  Mail,
  MessageSquare,
  User,
  Calculator,
  ArrowRight,
  Building2,
  MapPin,
  Layers,
  Camera,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, ProjectWork, Sector } from './data/sairajData';
import { ActiveView, Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HeritageManifesto } from './components/HeritageManifesto';
import { LandmarkLedger } from './components/LandmarkLedger';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { FootprintMap } from './components/FootprintMap';
import { ScopeEstimator } from './components/ScopeEstimator';
import { SiteGallery } from './components/SiteGallery';
import { ContactFooter } from './components/ContactFooter';
import { SairajLogo } from './components/SairajLogo';

const VALID_VIEWS: ActiveView[] = [
  'overview',
  'heritage',
  'works',
  'transformations',
  'footprint',
  'estimator',
  'gallery',
];

function getInitialView(): ActiveView {
  const hash = window.location.hash.replace('#', '') as ActiveView;
  return VALID_VIEWS.includes(hash) ? hash : 'overview';
}

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>(getInitialView);
  const [selectedSector, setSelectedSector] = useState<Sector | 'All'>('All');
  const [prefillProject, setPrefillProject] = useState<ProjectWork | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActiveView(getInitialView());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const switchView = (view: ActiveView) => {
    setActiveView(view);
    window.history.replaceState(null, '', `#${view}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroSectorJump = (sector: Sector) => {
    setSelectedSector(sector);
    switchView('works');
  };

  const handleInquireFromProject = (project: ProjectWork) => {
    setPrefillProject(project);
    switchView('estimator');
  };

  const quickLaunchCards: Array<{
    view: ActiveView;
    title: string;
    subtitle: string;
    icon: typeof Building2;
    badge: string;
  }> = [
      {
        view: 'works',
        title: 'Selected Works',
        subtitle: 'Hospitals, Universities, MHADA, Roads, Sheds & many more',
        icon: Building2,
        badge: 'Highlights',
      },
      {
        view: 'footprint',
        title: 'Our Satisfied Customers',
        subtitle: 'TIFR, MSC Bank, BTRA & 9 Mumbai/MMR Housing Societies',
        icon: MapPin,
        badge: '12+ Clients',
      },
      {
        view: 'transformations',
        title: 'Before & After Lab',
        subtitle: 'Slide real site photos from RCC shell to handover',
        icon: Layers,
        badge: 'Live Caliper',
      },
      {
        view: 'estimator',
        title: 'Scope & BOQ Planner',
        subtitle: 'Configure project size & send brief on WhatsApp',
        icon: Calculator,
        badge: 'Instant Brief',
      },
      {
        view: 'heritage',
        title: 'Heritage & QA Charter',
        subtitle: '25+ years engineering standards & founder profile',
        icon: ShieldCheck,
        badge: '4 QA Pillars',
      },
      {
        view: 'gallery',
        title: 'Site Photo Archive',
        subtitle: '12 verified field photographs across 4 sectors',
        icon: Camera,
        badge: 'Lightbox',
      },
    ];

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#071A36] text-[#F4F7FB]">
      <Navbar
        activeView={activeView}
        onSelectView={switchView}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main className={activeView === 'overview' ? 'pt-6 lg:pt-0' : 'pt-24 sm:pt-20'}>
        {activeView === 'overview' && (
          <>
            <HeroSection
              onSelectSector={handleHeroSectorJump}
              onJumpToEstimator={() => switchView('estimator')}
              onExploreWorks={() => switchView('works')}
            />

            {/* Quick Section Launcher on Overview — Zero Long Scroll */}
            <section className="py-12 sm:py-16 bg-[#FAF9F6] text-[#0B2C59] bg-blueprint-grid-light">
              <div className="max-w-7xl mx-auto px-4 sm:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1496A8] font-semibold">
                      Explore Dossier Sections
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2C59] mt-1">
                      Jump Straight to What You Need
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A5E7A]">
                    Select any section below or use the top bar—no endless scrolling.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                  {quickLaunchCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.view}
                        onClick={() => switchView(card.view)}
                        className="group text-left p-5 rounded-2xl bg-white hover:bg-[#0B2C59] border border-[#0B2C59]/12 hover:border-[#0B2C59] shadow-sm hover:shadow-xl transition-all flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="inline-flex items-center gap-2">
                            <span className="p-2 rounded-lg bg-[#EFF4F9] group-hover:bg-[#1496A8] text-[#0B2C59] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#1496A8] group-hover:text-[#5CD9E8]">
                              {card.badge}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-base sm:text-lg text-[#0B2C59] group-hover:text-white pt-1">
                            {card.title}
                          </h3>
                          <p className="text-xs text-[#4A5E7A] group-hover:text-[#B7C6DB] leading-relaxed">
                            {card.subtitle}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#1496A8] group-hover:text-[#2CC5D8] group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {activeView === 'heritage' && <HeritageManifesto />}
        {activeView === 'works' && (
          <LandmarkLedger
            selectedSector={selectedSector}
            onSelectSector={setSelectedSector}
            onInquireProject={handleInquireFromProject}
          />
        )}
        {activeView === 'transformations' && <BeforeAfterSlider />}
        {activeView === 'footprint' && <FootprintMap />}
        {activeView === 'estimator' && <ScopeEstimator prefillProject={prefillProject} />}
        {activeView === 'gallery' && <SiteGallery />}
      </main>

      <ContactFooter onOpenInquiry={() => setInquiryOpen(true)} />

      {/* Thumb-Reachable Sticky Mobile Action Bar */}
      <div className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#071A36]/95 backdrop-blur-xl border-t border-[#2CC5D8]/30 px-3 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.35)]">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#1496A8] text-white text-xs font-bold uppercase tracking-wide"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#0B2C59] border border-[#2CC5D8]/40 text-white text-xs font-semibold"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#2CC5D8]" />
            <span>WhatsApp</span>
          </a>
          <button
            onClick={() => switchView('estimator')}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#0B2C59] border border-white/15 text-[#7CE5F2] text-xs font-semibold cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-[#2CC5D8]" />
            <span>Scope</span>
          </button>
        </div>
      </div>

      {/* Direct Executive Engagement Modal */}
      {inquiryOpen && (
        <div
          className="no-print fixed inset-0 z-50 bg-[#040E1F]/80 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setInquiryOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-[#0B2C59] border border-[#2CC5D8]/45 p-6 sm:p-7 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between">
              <SairajLogo variant="dark" className="h-10 w-auto" />
              <button
                onClick={() => setInquiryOpen(false)}
                aria-label="Close contact dialog"
                className="p-2 rounded-full bg-white/8 hover:bg-white/15 text-[#B7C6DB] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#071A36] border border-white/12 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#1496A8]/25 border border-[#2CC5D8]/45 flex items-center justify-center text-[#2CC5D8] shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-base text-white">
                  {COMPANY_INFO.founder}
                </div>
                <div className="font-mono text-xs text-[#93A6C0]">Founder &amp; Principal Contractor</div>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#1496A8] hover:bg-[#2CC5D8] hover:text-[#071A36] text-white font-bold text-sm transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Namaste Rajendra ji, I reviewed the Sairaj Enterprises digital profile and would like to discuss a construction/civil project.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#071A36] hover:bg-[#103870] border border-[#2CC5D8]/45 text-white font-semibold text-sm transition-all"
              >
                <MessageSquare className="w-4 h-4 text-[#2CC5D8]" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#071A36] hover:bg-[#103870] border border-white/15 text-white font-semibold text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-[#2CC5D8]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
