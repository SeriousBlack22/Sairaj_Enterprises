import React, { useState } from 'react';
import { Award, CheckCircle2, ChevronDown, Layers, Shield, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/sairajData';

const PILLARS = [
  {
    id: 'materials',
    index: '01',
    title: 'Material & Structural Integrity',
    icon: Layers,
    summary:
      'Every cubic metre of concrete, steel reinforcement batch, and masonry course is selected to exceed public-works and institutional structural benchmarks.',
    standards: [
      'IS-compliant RCC mix design & slump testing discipline',
      'Anti-corrosion reinforcement detailing for coastal Mumbai climate',
      'Multi-layer waterproofing for hospitals, tanks & high-rises',
    ],
  },
  {
    id: 'execution',
    index: '02',
    title: 'Sector-Wide Technical Mastery',
    icon: Shield,
    summary:
      'Rare multi-disciplinary capability spanning live hospital expansions, university townships, hill-slope retaining walls, steel PEB sheds, and urban CHS towers.',
    standards: [
      'Zero-disruption execution inside operational campuses (TIFR, Civil Hospital)',
      'Heavy civil hydrology: 900 m retaining wall & filtration tanks at Igatpuri',
      'Rigid & flexible road pavements up to 22 km single-campus scale',
    ],
  },
  {
    id: 'collaboration',
    index: '03',
    title: 'Transparent Client Partnership',
    icon: Sparkles,
    summary:
      'We listen closely to housing society committees, institutional engineers, and government consultants to craft solutions tailored to each site’s constraints.',
    standards: [
      'Clear milestone scheduling & transparent BOQ accountability',
      'Direct founder-led site oversight by Rajendra B. Borse',
      'Dedicated post-completion responsiveness and handover documentation',
    ],
  },
  {
    id: 'legacy',
    index: '04',
    title: 'Two Decades of Proven Delivery',
    icon: Award,
    summary:
      'Quality is not merely meeting specifications—it is exceeding client expectations so every delivered structure stands as a multi-decade referral.',
    standards: [
      'Repeat institutional trust across Mumbai, Navi Mumbai, Nashik & Wardha',
      'Consistent safety practices across multi-storey scaffolding & steel trusses',
      'Turnkey ownership from excavation to final architectural coat',
    ],
  },
];

export const HeritageManifesto: React.FC = () => {
  const [activePillar, setActivePillar] = useState(PILLARS[0].id);
  const current = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  return (
    <section
      id="heritage"
      className="relative py-16 sm:py-24 bg-[#FAF9F6] text-[#0B2C59] bg-blueprint-grid-light overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Editorial Spread */}
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          <div className="min-w-0 lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2C59] text-[#5CD9E8] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
              <span>01 · Heritage &amp; Quality Charter</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B2C59] leading-[1.08]">
              Built on Engineering Discipline.{' '}
              <span className="font-serif italic font-semibold text-[#1496A8]">
                Trusted for 20+ Years.
              </span>
            </h2>

            <p className="text-sm sm:text-lg text-[#1E3557] leading-relaxed">
              Sairaj Enterprises is a premier construction and civil engineering enterprise founded
              by <strong>{COMPANY_INFO.founder}</strong>. Over two decades, we have earned an
              enduring reputation across{' '}
              <strong>
                Healthcare, Education, Government, Industrial, Infrastructure, and Cooperative
                Housing
              </strong>{' '}
              sectors.
            </p>

            <p className="text-sm sm:text-base text-[#4A5E7A] leading-relaxed">
              From 90,000 sq. ft. medical college nurses&apos; hostels and state forest department
              headquarters to delicate civil works at Tata Institute of Fundamental Research (TIFR)
              and Vipassana Kendra, every structure reflects our founding belief: quality is never an
              afterthought—it is the cornerstone of legacy.
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-[#0B2C59]/15">
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0B2C59]">20+</div>
                <div className="text-[11px] sm:text-xs text-[#4A5E7A] font-medium">Years Active</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#1496A8]">6</div>
                <div className="text-[11px] sm:text-xs text-[#4A5E7A] font-medium">Core Sectors</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0B2C59]">100%</div>
                <div className="text-[11px] sm:text-xs text-[#4A5E7A] font-medium">Founder Oversight</div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#0B2C59]/15 aspect-[16/10]">
              <img
                src="/assets/hero/quality-craft.jpg"
                alt="Architectural Concrete and Structural Engineering Joint"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071A36]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5CD9E8]">
                    Quality Benchmark
                  </div>
                  <div className="font-display text-base sm:text-lg font-bold">
                    Beyond Specifications. Built to Endure.
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#1496A8] text-white font-mono text-[10px] sm:text-xs font-bold">
                  ZERO COMPROMISE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 4-Pillar Engineering Matrix: Inline Accordion on Mobile + Split Panel on Desktop */}
        <div className="mt-12 sm:mt-16 grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="min-w-0 lg:col-span-5 grid grid-cols-1 gap-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const active = pillar.id === activePillar;
              return (
                <div
                  key={pillar.id}
                  className={`rounded-xl border transition-all overflow-hidden ${
                    active
                      ? 'bg-[#0B2C59] text-white border-[#0B2C59] shadow-xl shadow-[#0B2C59]/15'
                      : 'bg-white hover:bg-[#EFF4F9] text-[#0B2C59] border-[#0B2C59]/12'
                  }`}
                >
                  <button
                    onClick={() => setActivePillar(pillar.id)}
                    className="w-full text-left p-4 flex items-center gap-3.5 cursor-pointer"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                        active ? 'bg-[#1496A8] text-white' : 'bg-[#EFF4F9] text-[#0B2C59]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`font-mono text-[10px] tracking-widest uppercase ${
                          active ? 'text-[#5CD9E8]' : 'text-[#5A6E8C]'
                        }`}
                      >
                        Pillar {pillar.index}
                      </div>
                      <div className="font-display font-bold text-sm sm:text-base truncate">
                        {pillar.title}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 lg:hidden transition-transform shrink-0 ${
                        active ? 'rotate-180 text-[#5CD9E8]' : 'text-[#5A6E8C]'
                      }`}
                    />
                  </button>

                  {/* Mobile Inline Accordion Body */}
                  {active && (
                    <div className="lg:hidden px-4 pb-4 pt-1 border-t border-white/10 space-y-3 text-[#E2EBF5]">
                      <p className="text-xs leading-relaxed">{pillar.summary}</p>
                      <div className="space-y-2">
                        {pillar.standards.map((std) => (
                          <div key={std} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2CC5D8] shrink-0 mt-0.5" />
                            <span className="text-xs text-[#F4F7FB]">{std}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Detail Panel */}
          <div className="hidden lg:flex lg:col-span-7 rounded-2xl bg-[#071A36] text-[#F4F7FB] p-9 border border-[#1496A8]/40 flex-col justify-between shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2CC5D8]">
                  Engineering Standard · {current.index}
                </span>
                <span className="font-mono text-[11px] text-[#93A6C0]">SAIRAJ QA PROTOCOL</span>
              </div>
              <h3 className="font-display text-3xl font-bold text-white">{current.title}</h3>
              <p className="text-base text-[#E2EBF5]/85 leading-relaxed">{current.summary}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#93A6C0]">
                Verified Field Practices
              </div>
              {current.standards.map((std) => (
                <div key={std} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#2CC5D8] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#F4F7FB]/90">{std}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
