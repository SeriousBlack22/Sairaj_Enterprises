import React, { useState } from 'react';
import { MapPin, Building2, Landmark, Compass } from 'lucide-react';
import { REGIONAL_HUBS, SATISFIED_CLIENTS } from '../data/sairajData';

export const FootprintMap: React.FC = () => {
  const [mapTab, setMapTab] = useState<'mmr' | 'maharashtra'>('mmr');
  const [selectedClientId, setSelectedClientId] = useState<string>(SATISFIED_CLIENTS[0].id);
  const [regionFilter, setRegionFilter] = useState<'All' | 'Mumbai' | 'Navi Mumbai'>('All');
  const [mobileListMode, setMobileListMode] = useState<'swipe' | 'list'>('list');

  const filteredClients = SATISFIED_CLIENTS.filter(
    (c) => regionFilter === 'All' || c.region === regionFilter
  );

  const selectedClient =
    SATISFIED_CLIENTS.find((c) => c.id === selectedClientId) ?? SATISFIED_CLIENTS[0];

  return (
    <section
      id="footprint"
      className="relative py-16 sm:py-24 bg-[#071A36] text-[#F4F7FB] bg-blueprint-grid overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1496A8]/20 border border-[#2CC5D8]/40 text-[#7CE5F2] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
              <span>04 · Our Satisfied Customers</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Our Satisfied Customers Across{' '}
              <span className="font-serif italic font-semibold text-[#2CC5D8]">
                Mumbai, Navi Mumbai &amp; Maharashtra.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#B7C6DB]">
              Explore our satisfied institutional, banking, and cooperative housing society clients
              across Mumbai &amp; Navi Mumbai—plus our regional execution corridor.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:inline-flex rounded-xl bg-[#0B2C59] border border-white/15 p-1 w-full sm:w-auto">
            <button
              onClick={() => setMapTab('mmr')}
              className={`px-3 sm:px-4 py-2 rounded-lg text-[11px] sm:text-xs font-mono transition-all cursor-pointer text-center ${
                mapTab === 'mmr'
                  ? 'bg-[#1496A8] text-white font-bold'
                  : 'text-[#B7C6DB] hover:text-white'
              }`}
            >
              Mumbai &amp; MMR (12)
            </button>
            <button
              onClick={() => setMapTab('maharashtra')}
              className={`px-3 sm:px-4 py-2 rounded-lg text-[11px] sm:text-xs font-mono transition-all cursor-pointer text-center ${
                mapTab === 'maharashtra'
                  ? 'bg-[#1496A8] text-white font-bold'
                  : 'text-[#B7C6DB] hover:text-white'
              }`}
            >
              Maharashtra Corridor
            </button>
          </div>
        </div>

        {mapTab === 'mmr' && (
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Spatial Radar SVG */}
            <div className="min-w-0 lg:col-span-6 rounded-2xl bg-[#0B2C59]/85 border border-[#2CC5D8]/30 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 z-10">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2CC5D8]">
                    MMR Spatial Telemetry
                  </div>
                  <div className="font-display text-base sm:text-lg font-bold text-white">
                    Mumbai &amp; Navi Mumbai Nodes
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {(['All', 'Mumbai', 'Navi Mumbai'] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRegionFilter(r)}
                      className={`px-2.5 py-1.5 rounded-md text-[10px] font-mono border cursor-pointer ${
                        regionFilter === r
                          ? 'bg-[#1496A8] text-white border-[#2CC5D8] font-bold'
                          : 'bg-[#071A36] text-[#B7C6DB] border-white/15'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map SVG Canvas — Compact Height on Mobile */}
              <div className="relative h-[270px] sm:h-[310px] lg:flex-1 my-3.5 rounded-xl bg-[#071A36] border border-white/12 overflow-hidden">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                >
                  <circle cx="48" cy="54" r="22" fill="none" stroke="rgba(44,197,216,0.16)" strokeWidth="0.3" strokeDasharray="1 1" />
                  <circle cx="48" cy="54" r="38" fill="none" stroke="rgba(44,197,216,0.1)" strokeWidth="0.3" strokeDasharray="1 1" />

                  <path
                    d="M 16 15 L 48 16 L 50 42 L 42 58 L 32 72 L 23 88 L 16 82 L 19 60 L 17 38 Z"
                    fill="rgba(44, 197, 216, 0.09)"
                    stroke="rgba(44, 197, 216, 0.35)"
                    strokeWidth="0.4"
                  />
                  <path
                    d="M 58 14 L 92 14 L 92 88 L 62 88 L 58 64 L 56 38 Z"
                    fill="rgba(244, 247, 251, 0.05)"
                    stroke="rgba(244, 247, 251, 0.22)"
                    strokeWidth="0.4"
                  />
                  <line x1="40" y1="54" x2="63" y2="51" stroke="rgba(44,197,216,0.4)" strokeWidth="0.4" strokeDasharray="1.2 1.2" />
                  <line x1="24" y1="82" x2="69" y2="79" stroke="rgba(44,197,216,0.26)" strokeWidth="0.3" strokeDasharray="1 1.5" />

                  <text x="20" y="23" fill="rgba(244,247,251,0.4)" fontSize="3.4" fontFamily="monospace">
                    MUMBAI
                  </text>
                  <text x="62" y="23" fill="rgba(44,197,216,0.55)" fontSize="3.4" fontFamily="monospace">
                    NAVI MUMBAI
                  </text>
                </svg>

                {filteredClients.map((client) => {
                  const isSelected = client.id === selectedClient.id;
                  const isPremier = client.category === 'Research & Banking';
                  return (
                    <button
                      key={client.id}
                      onClick={() => setSelectedClientId(client.id)}
                      style={{
                        left: `${client.mapCoords.x}%`,
                        top: `${client.mapCoords.y}%`,
                      }}
                      title={`${client.name} (${client.microMarket})`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 p-2 group cursor-pointer focus:outline-none"
                    >
                      {isSelected && (
                        <span className="absolute inset-0 m-1 rounded-full bg-[#2CC5D8]/40 animate-ping" />
                      )}
                      <span
                        className={`relative block rounded-full transition-all border ${
                          isSelected
                            ? 'w-5 h-5 bg-[#2CC5D8] border-white scale-115 shadow-[0_0_20px_rgba(44,197,216,0.95)]'
                            : isPremier
                            ? 'w-4 h-4 bg-[#1496A8] border-[#071A36] hover:scale-125'
                            : 'w-3.5 h-3.5 bg-[#F4F7FB]/85 border-[#071A36] hover:bg-[#2CC5D8] hover:scale-125'
                        }`}
                      />
                      <span
                        className={`hidden sm:block absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[#071A36]/95 border text-[9px] font-mono pointer-events-none transition-opacity ${
                          isSelected
                            ? 'opacity-100 border-[#2CC5D8] text-[#7CE5F2] z-20'
                            : 'opacity-0 group-hover:opacity-100 border-white/15 text-white z-10'
                        }`}
                      >
                        {client.microMarket}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#071A36] border border-[#2CC5D8]/40 p-3.5 sm:p-4 flex items-start gap-3 z-10">
                <div className="p-2 rounded-lg bg-[#1496A8]/25 text-[#2CC5D8] shrink-0">
                  {selectedClient.category === 'Research & Banking' ? (
                    <Landmark className="w-5 h-5" />
                  ) : (
                    <Building2 className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#1496A8]/25 text-[#7CE5F2]">
                      {selectedClient.region} · {selectedClient.pinCode}
                    </span>
                    <span className="font-mono text-[10px] text-[#93A6C0]">
                      {selectedClient.category}
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-white mt-1">
                    {selectedClient.name}
                  </div>
                  <div className="text-xs text-[#B7C6DB] mt-0.5 leading-relaxed">
                    {selectedClient.address}
                  </div>
                </div>
              </div>
            </div>

            {/* Satisfied Customers Directory: Clean List or Swipe on Mobile / Vertical Grid on Desktop */}
            <div className="min-w-0 lg:col-span-6 overflow-hidden">
              <div className="flex items-center justify-between lg:hidden mb-2.5">
                <span className="text-[11px] font-mono text-[#7CE5F2]">
                  Satisfied Customers ({filteredClients.length})
                </span>
                <div className="inline-flex rounded-lg bg-[#0B2C59] border border-white/15 p-0.5 text-[10px] font-mono">
                  <button
                    onClick={() => setMobileListMode('list')}
                    className={`px-2.5 py-1 rounded-md cursor-pointer ${
                      mobileListMode === 'list' ? 'bg-[#1496A8] text-white font-bold' : 'text-[#B7C6DB]'
                    }`}
                  >
                    Full List
                  </button>
                  <button
                    onClick={() => setMobileListMode('swipe')}
                    className={`px-2.5 py-1 rounded-md cursor-pointer ${
                      mobileListMode === 'swipe' ? 'bg-[#1496A8] text-white font-bold' : 'text-[#B7C6DB]'
                    }`}
                  >
                    Swipe
                  </button>
                </div>
              </div>
              <div
                className={
                  mobileListMode === 'swipe'
                    ? 'w-full max-w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 pb-2 lg:pb-0 lg:grid lg:grid-cols-2 lg:max-h-[560px] lg:overflow-y-auto lg:pr-1'
                    : 'grid grid-cols-1 sm:grid-cols-2 gap-3 lg:max-h-[560px] lg:overflow-y-auto lg:pr-1'
                }
              >
                {filteredClients.map((client) => {
                  const active = client.id === selectedClient.id;
                  return (
                    <button
                      key={client.id}
                      onClick={() => setSelectedClientId(client.id)}
                      className={`${
                        mobileListMode === 'swipe'
                          ? 'snap-start shrink-0 w-[82%] sm:w-[270px] lg:w-auto'
                          : 'w-full'
                      } text-left p-4 rounded-xl border transition-all flex flex-col justify-between cursor-pointer ${
                        active
                          ? 'bg-[#103870] border-[#2CC5D8] shadow-lg shadow-[#2CC5D8]/10'
                          : 'bg-[#0B2C59]/75 border-white/12 hover:border-[#2CC5D8]/50'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider ${
                              client.category === 'Research & Banking'
                                ? 'text-[#5CD9E8] font-semibold'
                                : 'text-[#93A6C0]'
                            }`}
                          >
                            {client.category}
                          </span>
                          <span className="font-mono text-[10px] text-[#2CC5D8]">
                            {client.region}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-sm text-white leading-snug">
                          {client.name}
                        </h3>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-start gap-1.5 text-[11px] text-[#B7C6DB]">
                        <MapPin className="w-3.5 h-3.5 text-[#2CC5D8] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{client.address}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {mapTab === 'maharashtra' && (
          <div className="rounded-2xl bg-[#0B2C59]/85 border border-[#2CC5D8]/30 p-4 sm:p-8 space-y-6">
            <div className="relative h-56 sm:h-80 rounded-xl bg-[#071A36] border border-white/12 overflow-hidden">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M 18 62 Q 25 54, 32 48 T 40 36 Q 60 32, 82 34"
                  fill="none"
                  stroke="#2CC5D8"
                  strokeWidth="0.6"
                  strokeDasharray="1.5 1.2"
                />
              </svg>

              {REGIONAL_HUBS.map((hub, idx) => (
                <div
                  key={hub.id}
                  style={{ left: `${hub.mapCoords.x}%`, top: `${hub.mapCoords.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                >
                  {/* Numbered badge on mobile to avoid overlapping labels; full card on sm+ */}
                  <div className="w-6 h-6 sm:w-5 sm:h-5 rounded-full bg-[#2CC5D8] border-2 border-white shadow-[0_0_20px_rgba(44,197,216,0.9)] flex items-center justify-center font-mono text-[10px] font-bold text-[#071A36]">
                    <span className="sm:hidden">{idx + 1}</span>
                  </div>
                  <div className="hidden sm:block mt-2 px-3 py-1.5 rounded-lg bg-[#0B2C59]/95 border border-[#2CC5D8]/45 text-center whitespace-nowrap shadow-xl">
                    <div className="font-display text-xs font-bold text-white">{hub.city}</div>
                    <div className="font-mono text-[10px] text-[#7CE5F2]">{hub.projectsCount}</div>
                  </div>
                </div>
              ))}

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#0B2C59]/90 border border-white/15 font-mono text-[9px] sm:text-[11px] text-[#B7C6DB]">
                <Compass className="w-3.5 h-3.5 text-[#2CC5D8] shrink-0" />
                <span className="truncate">MAHARASHTRA CORRIDOR · KONKAN → NASHIK → VIDARBHA</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {REGIONAL_HUBS.map((hub, idx) => (
                <div
                  key={hub.id}
                  className="p-4 rounded-xl bg-[#071A36] border border-white/12 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm sm:text-base text-white">
                      <span className="sm:hidden text-[#2CC5D8] font-mono mr-1.5">0{idx + 1}.</span>
                      {hub.city}
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-[#1496A8]/25 text-[#7CE5F2] shrink-0">
                      {hub.projectsCount}
                    </span>
                  </div>
                  <p className="text-xs text-[#B7C6DB] leading-relaxed">{hub.highlight}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Client Trust Marquee */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-white/12 overflow-hidden">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#93A6C0] text-center mb-5">
            Selected Institutional, Banking &amp; Society Roster
          </div>
          <div className="overflow-hidden">
            <div className="animate-marquee gap-4 sm:gap-6 items-center">
              {[...SATISFIED_CLIENTS, ...SATISFIED_CLIENTS].map((c, i) => (
                <div
                  key={`${c.id}-${i}`}
                  className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#0B2C59] border border-white/12 font-display text-xs sm:text-sm font-semibold text-[#E2EBF5] whitespace-nowrap"
                >
                  {c.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
