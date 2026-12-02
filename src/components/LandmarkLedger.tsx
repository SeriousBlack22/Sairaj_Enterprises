import React, { useMemo, useState } from 'react';
import {
  LayoutGrid,
  Table2,
  Search,
  MapPin,
  ArrowUpRight,
  X,
  Building,
  Ruler,
  Sparkles,
  HeartPulse,
  GraduationCap,
  Landmark,
  Route,
  Factory,
  Home,
} from 'lucide-react';
import { LANDMARK_WORKS, ProjectWork, Sector } from '../data/sairajData';

interface LandmarkLedgerProps {
  selectedSector: Sector | 'All';
  onSelectSector: (sector: Sector | 'All') => void;
  onInquireProject: (project: ProjectWork) => void;
}

const SECTORS: Array<Sector | 'All'> = [
  'All',
  'Healthcare',
  'Education',
  'Government',
  'Infrastructure',
  'Industrial & Banking',
  'Residential',
];

const SECTOR_ICON: Record<Sector, typeof Building> = {
  Healthcare: HeartPulse,
  Education: GraduationCap,
  Government: Landmark,
  Infrastructure: Route,
  'Industrial & Banking': Factory,
  Residential: Home,
};

export const LandmarkLedger: React.FC<LandmarkLedgerProps> = ({
  selectedSector,
  onSelectSector,
  onInquireProject,
}) => {
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeProject, setActiveProject] = useState<ProjectWork | null>(null);

  const filtered = useMemo(() => {
    return LANDMARK_WORKS.filter((item) => {
      const matchesSector = selectedSector === 'All' || item.sector === selectedSector;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.scale.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [selectedSector, query]);

  return (
    <section id="works" className="relative py-16 sm:py-24 bg-[#071A36] text-[#F4F7FB] bg-blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1496A8]/20 border border-[#2CC5D8]/40 text-[#7CE5F2] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
              <span>02 · Selected Works Portfolio</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Selected Landmark Works.{' '}
              <span className="font-serif italic font-semibold text-[#2CC5D8]">
                Proven Across 25+ Years.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#B7C6DB]">
              A representative selection of major institutional, healthcare, road infrastructure,
              industrial, and residential projects—and many more delivered across Maharashtra.
            </p>
          </div>

          {/* Search + View Toggle */}
          <div className="flex items-center gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-[#93A6C0] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project, city, sq. ft..."
                className="pl-10 pr-4 py-2.5 rounded-xl bg-[#0B2C59] border border-white/15 focus:border-[#2CC5D8] outline-none text-base sm:text-sm text-white placeholder:text-[#93A6C0] w-full sm:w-64"
              />
            </div>

            <div className="inline-flex rounded-xl bg-[#0B2C59] border border-white/15 p-1 shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#1496A8] text-white font-bold'
                    : 'text-[#B7C6DB] hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cards</span>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#1496A8] text-white font-bold'
                    : 'text-[#B7C6DB] hover:text-white'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Schedule</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sector Filter Pills */}
        <div className="w-full max-w-full flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 mb-7 pb-1">
          {SECTORS.map((sec) => {
            const count =
              sec === 'All'
                ? LANDMARK_WORKS.length
                : LANDMARK_WORKS.filter((w) => w.sector === sec).length;
            const active = selectedSector === sec;
            return (
              <button
                key={sec}
                onClick={() => onSelectSector(sec)}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 border cursor-pointer ${
                  active
                    ? 'bg-[#1496A8] text-white border-[#2CC5D8] font-bold shadow-lg shadow-[#1496A8]/25'
                    : 'bg-[#0B2C59]/80 text-[#E2EBF5] border-white/12 hover:border-[#2CC5D8]/60'
                }`}
              >
                <span>{sec}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                    active ? 'bg-white/20 text-white' : 'bg-white/10 text-[#93A6C0]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-white/15 bg-[#0B2C59] p-10 text-center space-y-3">
            <p className="text-base text-white">No works matched &ldquo;{query}&rdquo;.</p>
            <button
              onClick={() => {
                setQuery('');
                onSelectSector('All');
              }}
              className="px-4 py-2 rounded-lg bg-[#1496A8] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Clean Architectural Blueprint Cards (Zero Mismatched Photos) */}
        {filtered.length > 0 && viewMode === 'grid' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map((work) => {
              const Icon = SECTOR_ICON[work.sector];
              return (
                <article
                  key={work.id}
                  onClick={() => setActiveProject(work)}
                  className="group rounded-2xl bg-[#0B2C59]/85 border border-white/12 hover:border-[#2CC5D8]/70 p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl cursor-pointer relative overflow-hidden"
                >
                  {/* Top Architectural Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1496A8] via-[#2CC5D8] to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2">
                        <span className="p-2 rounded-lg bg-[#071A36] border border-[#2CC5D8]/30 text-[#2CC5D8]">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="font-mono text-[10px] font-bold text-[#7CE5F2]">
                            {work.code}
                          </div>
                          <div className="text-[11px] font-medium text-[#B7C6DB]">
                            {work.sector}
                          </div>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-md bg-[#1496A8] text-white font-mono text-[11px] font-bold shadow shrink-0">
                        {work.scale}
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug group-hover:text-[#7CE5F2] transition-colors">
                        {work.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#93A6C0]">
                        <MapPin className="w-3.5 h-3.5 text-[#2CC5D8] shrink-0" />
                        <span>{work.location}</span>
                      </div>
                      <p className="text-xs text-[#B7C6DB] leading-relaxed pt-1">
                        {work.scopeNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#2CC5D8]">
                    <span>Inspect Technical Brief</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tender Schedule Table View */}
        {filtered.length > 0 && viewMode === 'table' && (
          <div className="rounded-2xl border border-white/15 bg-[#0B2C59] overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/15 bg-[#071A36] font-mono text-[11px] uppercase tracking-wider text-[#5CD9E8]">
                    <th className="py-3.5 px-4">Code</th>
                    <th className="py-3.5 px-4">Project Description</th>
                    <th className="py-3.5 px-4">Sector</th>
                    <th className="py-3.5 px-4">Scale / Volume</th>
                    <th className="py-3.5 px-4">Location / Entity</th>
                    <th className="py-3.5 px-4 text-right">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {filtered.map((work) => (
                    <tr
                      key={work.id}
                      onClick={() => setActiveProject(work)}
                      className="hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#2CC5D8]">
                        {work.code}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-white">{work.title}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-md bg-white/8 border border-white/12 text-xs text-[#E2EBF5] whitespace-nowrap">
                          {work.sector}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#7CE5F2] whitespace-nowrap">
                        {work.scale}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#B7C6DB] whitespace-nowrap">
                        {work.location}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-[#2CC5D8] hover:underline">
                          View <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Blueprint Technical Brief Modal (No Mismatched Photo) */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#040E1F]/80 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-t-3xl sm:rounded-2xl bg-[#0B2C59] border border-[#2CC5D8]/45 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-[#071A36] p-5 sm:p-6 border-b border-white/12 flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-bold text-[#5CD9E8]">
                  {activeProject.code} · {activeProject.sector.toUpperCase()}
                </span>
                <h3 className="font-display text-lg sm:text-2xl font-bold text-white mt-1">
                  {activeProject.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close specification modal"
                className="p-2.5 rounded-full bg-white/8 text-white hover:text-[#2CC5D8] border border-white/15 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                <div className="p-3 rounded-xl bg-[#071A36] border border-white/10">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#93A6C0]">
                    <Ruler className="w-3.5 h-3.5 text-[#2CC5D8]" />
                    <span>Scale</span>
                  </div>
                  <div className="font-mono text-xs sm:text-sm font-bold text-[#7CE5F2] mt-1">
                    {activeProject.scale}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#071A36] border border-white/10">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#93A6C0]">
                    <MapPin className="w-3.5 h-3.5 text-[#2CC5D8]" />
                    <span>Location</span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                    {activeProject.location}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-[#071A36] border border-white/10">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#93A6C0]">
                    <Building className="w-3.5 h-3.5 text-[#2CC5D8]" />
                    <span>Status</span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-emerald-400 mt-1">
                    Completed &amp; Delivered
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#93A6C0]">
                  Technical Execution Brief
                </div>
                <p className="text-xs sm:text-sm text-[#E2EBF5]/90 leading-relaxed">
                  {activeProject.scopeNote}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5">
                <button
                  onClick={() => setActiveProject(null)}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl border border-white/20 text-xs font-mono text-[#B7C6DB] hover:text-white cursor-pointer"
                >
                  Close Dossier
                </button>
                <button
                  onClick={() => {
                    const proj = activeProject;
                    setActiveProject(null);
                    onInquireProject(proj);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1496A8] hover:bg-[#2CC5D8] hover:text-[#071A36] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Estimate Similar Project</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
