import React, { useEffect, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  MessageSquare,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, ProjectWork } from '../data/sairajData';

export type ProjectCategory =
  | 'Institutional / Healthcare / Education'
  | 'Cooperative Housing Society (CHS)'
  | 'Industrial Shed / Steel PEB'
  | 'Civil Road / Retaining Wall / Infra'
  | 'Turnkey Residential / Apartments';

interface ScopeEstimatorProps {
  prefillProject: ProjectWork | null;
}

const CATEGORY_CONFIG: Record<
  ProjectCategory,
  {
    unitLabel: string;
    min: number;
    max: number;
    step: number;
    defaultVal: number;
    benchmarkNote: string;
    deliverables: string[];
  }
> = {
  'Institutional / Healthcare / Education': {
    unitLabel: 'sq. ft',
    min: 10000,
    max: 120000,
    step: 5000,
    defaultVal: 45000,
    benchmarkNote: 'Benchmarked against Hire Medical College (90,000 sq. ft) & MGAHV Campus Works.',
    deliverables: [
      'IS-456 RCC structural execution & curing logs',
      'Clinical / institutional utility & MEP coordination',
      'Active-campus safety barricading & zero-disruption phasing',
    ],
  },
  'Cooperative Housing Society (CHS)': {
    unitLabel: 'sq. ft',
    min: 5000,
    max: 80000,
    step: 2500,
    defaultVal: 25000,
    benchmarkNote: 'Benchmarked against Mumbai & Navi Mumbai CHS works (Vashi, Bandra, Matunga, Mulund).',
    deliverables: [
      'Structural RCC audit support & polymer jacketing',
      'Exterior waterproofing, sand-faced plaster & weather-coat',
      'Society terrace, compound paving & gatehouse upgrade',
    ],
  },
  'Industrial Shed / Steel PEB': {
    unitLabel: 'sq. ft',
    min: 5000,
    max: 100000,
    step: 2500,
    defaultVal: 30000,
    benchmarkNote: 'Benchmarked against Bramha-Cotfed Pvt. Ltd. & Nagan-Dam Mechanical Shed.',
    deliverables: [
      'Heavy-duty tremix / industrial VDF flooring',
      'Clear-span structural steel truss & crane-beam alignment',
      'High-wind roof sheeting, turbo ventilators & civil plinth',
    ],
  },
  'Civil Road / Retaining Wall / Infra': {
    unitLabel: 'linear metres',
    min: 250,
    max: 25000,
    step: 250,
    defaultVal: 3500,
    benchmarkNote: 'Benchmarked against MGAHV 22 km Concrete Road & Igatpuri 900 m Retaining Wall.',
    deliverables: [
      'Sub-grade compaction, WBM & camber drainage profiling',
      'PQC rigid concrete or dense bituminous macadam laying',
      'Expansion joints, gabion/RCC retaining walls & kerbstones',
    ],
  },
  'Turnkey Residential / Apartments': {
    unitLabel: 'sq. ft',
    min: 3000,
    max: 60000,
    step: 1500,
    defaultVal: 27000,
    benchmarkNote: 'Benchmarked against Ozar Nashik Apartments (27,000 sq. ft) & Muskan Villa Vashi.',
    deliverables: [
      'Foundation to terrace RCC & AAC/brick masonry',
      'Concealed plumbing, electrical & vitrified/stone finishes',
      'Architectural elevation cladding, MS railings & handover QA',
    ],
  },
};

export const ScopeEstimator: React.FC<ScopeEstimatorProps> = ({ prefillProject }) => {
  const [category, setCategory] = useState<ProjectCategory>(
    'Institutional / Healthcare / Education'
  );
  const [scale, setScale] = useState<number>(45000);
  const [finishTier, setFinishTier] = useState<'Core & Shell' | 'Turnkey Standard' | 'Turnkey Premium'>('Turnkey Standard');
  const [region, setRegion] = useState<string>('Mumbai / Navi Mumbai');
  const [clientName, setClientName] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!prefillProject) return;
    if (prefillProject.sector === 'Healthcare' || prefillProject.sector === 'Education' || prefillProject.sector === 'Government') {
      setCategory('Institutional / Healthcare / Education');
      setScale(prefillProject.scaleNumeric && prefillProject.unit === 'sq. ft' ? prefillProject.scaleNumeric : 45000);
    } else if (prefillProject.sector === 'Infrastructure') {
      setCategory('Civil Road / Retaining Wall / Infra');
      const meters =
        prefillProject.unit === 'km' && prefillProject.scaleNumeric
          ? prefillProject.scaleNumeric * 1000
          : prefillProject.scaleNumeric ?? 3500;
      setScale(Math.min(25000, Math.max(250, meters)));
    } else if (prefillProject.sector === 'Industrial & Banking') {
      setCategory('Industrial Shed / Steel PEB');
      setScale(prefillProject.scaleNumeric ?? 25000);
    } else {
      setCategory('Turnkey Residential / Apartments');
      setScale(prefillProject.scaleNumeric ?? 27000);
    }
  }, [prefillProject]);

  const cfg = CATEGORY_CONFIG[category];

  const handleCategoryChange = (next: ProjectCategory) => {
    setCategory(next);
    setScale(CATEGORY_CONFIG[next].defaultVal);
  };

  const computeMonths = () => {
    if (category === 'Civil Road / Retaining Wall / Infra') {
      return Math.max(3, Math.min(24, Math.round(scale / 1200) + 2));
    }
    const base = Math.round(scale / 5500) + 4;
    const tierMult = finishTier === 'Core & Shell' ? 0.75 : finishTier === 'Turnkey Premium' ? 1.15 : 1;
    return Math.max(4, Math.min(30, Math.round(base * tierMult)));
  };

  const estMonths = computeMonths();
  const formattedScale =
    cfg.unitLabel === 'linear metres' && scale >= 1000
      ? `${(scale / 1000).toFixed(2)} km (${scale.toLocaleString('en-IN')} m)`
      : `${scale.toLocaleString('en-IN')} ${cfg.unitLabel}`;

  const briefText = `Namaste Rajendra ji (Sairaj Enterprises),
We would like to discuss a preliminary civil/construction mandate:
• Client / Organization: ${clientName.trim() || 'Prospective Client'}
• Project Category: ${category}
• Proposed Scale: ${formattedScale}
• Execution Scope: ${finishTier}
• Location / Region: ${region}
• Estimated Window Discussed: ~${estMonths} Months
Please share an appointment slot for site review & formal quotation.`;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(briefText)}`;
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${category} (${formattedScale})`
  )}&body=${encodeURIComponent(briefText)}`;

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="estimator"
      className="relative py-16 sm:py-24 bg-[#FAF9F6] text-[#0B2C59] bg-blueprint-grid-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl space-y-3 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2C59] text-[#5CD9E8] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
            <Calculator className="w-3.5 h-3.5" />
            <span>05 · Interactive Project Scope &amp; Tender Planner</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B2C59]">
            Configure Your{' '}
            <span className="font-serif italic font-semibold text-[#1496A8]">
              Engineering Brief.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#4A5E7A]">
            Select your sector, scale, and execution tier to generate a tailored preliminary project
            dossier and dispatch it directly to <strong>{COMPANY_INFO.founder}</strong> via WhatsApp
            or Email.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Interactive Configurator */}
          <div className="min-w-0 lg:col-span-7 rounded-2xl bg-white border border-[#0B2C59]/12 p-5 sm:p-8 shadow-xl space-y-6 sm:space-y-7">
            <div className="space-y-2.5">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#4A5E7A]">
                1. Select Project Typology
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {(Object.keys(CATEGORY_CONFIG) as ProjectCategory[]).map((cat) => {
                  const active = cat === category;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`text-left px-4 py-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0B2C59] text-[#5CD9E8] border-[#0B2C59] shadow-md'
                          : 'bg-[#EFF4F9]/75 text-[#0B2C59] border-[#0B2C59]/12 hover:border-[#1496A8]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#0B2C59]/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-mono text-[11px] uppercase tracking-wider text-[#4A5E7A]">
                  2. Approximate Volume / Length
                </label>
                <span className="px-3 py-1 rounded-lg bg-[#0B2C59] text-[#5CD9E8] font-mono text-xs sm:text-sm font-bold">
                  {formattedScale}
                </span>
              </div>
              <input
                type="range"
                min={cfg.min}
                max={cfg.max}
                step={cfg.step}
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full accent-[#1496A8] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-[#5A6E8C]">
                <span>{cfg.min.toLocaleString('en-IN')} {cfg.unitLabel}</span>
                <span>{cfg.max.toLocaleString('en-IN')} {cfg.unitLabel}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#0B2C59]/10">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#4A5E7A]">
                3. Contract Execution Model
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(['Core & Shell', 'Turnkey Standard', 'Turnkey Premium'] as const).map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setFinishTier(tier)}
                    className={`px-3 py-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      finishTier === tier
                        ? 'bg-[#1496A8] text-white border-[#1496A8] font-bold shadow'
                        : 'bg-[#EFF4F9]/75 text-[#0B2C59] border-[#0B2C59]/12 hover:border-[#1496A8]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-[#0B2C59]/10">
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#4A5E7A]">
                  4. Site Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-[#EFF4F9] border border-[#0B2C59]/15 text-base sm:text-sm font-medium text-[#0B2C59] outline-none focus:border-[#1496A8]"
                >
                  <option>Mumbai / Navi Mumbai</option>
                  <option>Nashik / Igatpuri</option>
                  <option>Wardha / Vidarbha</option>
                  <option>Other Maharashtra</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#4A5E7A]">
                  5. Organization / Society Name
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Horizon CHS / ABC Trust"
                  className="w-full px-3.5 py-3 rounded-xl bg-[#EFF4F9] border border-[#0B2C59]/15 text-base sm:text-sm text-[#0B2C59] placeholder:text-[#5A6E8C] outline-none focus:border-[#1496A8]"
                />
              </div>
            </div>
          </div>

          {/* Right Live Output Brief */}
          <div className="min-w-0 lg:col-span-5 rounded-2xl bg-[#071A36] text-[#F4F7FB] p-5 sm:p-8 border border-[#2CC5D8]/35 shadow-2xl space-y-5 sm:space-y-6">
            <div className="flex items-start justify-between border-b border-white/15 pb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2CC5D8]">
                  Generated Preliminary Dossier
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                  {category}
                </h3>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#2CC5D8] shrink-0" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#0B2C59] border border-white/12">
                <div className="font-mono text-[10px] uppercase text-[#93A6C0]">Target Volume</div>
                <div className="font-mono text-xs sm:text-sm font-bold text-[#7CE5F2] mt-1">
                  {formattedScale}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0B2C59] border border-white/12">
                <div className="flex items-center gap-1 font-mono text-[10px] uppercase text-[#93A6C0]">
                  <Clock className="w-3 h-3 text-[#2CC5D8]" />
                  <span>Est. Schedule</span>
                </div>
                <div className="font-mono text-xs sm:text-sm font-bold text-white mt-1">
                  ~{estMonths} Months*
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#0B2C59] border border-[#2CC5D8]/30 p-3.5 sm:p-4 text-xs text-[#7CE5F2] leading-relaxed">
              {cfg.benchmarkNote}
            </div>

            <div className="space-y-2.5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#93A6C0]">
                Included Engineering Protocol
              </div>
              {cfg.deliverables.map((d) => (
                <div key={d} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E2EBF5]">
                  <CheckCircle2 className="w-4 h-4 text-[#2CC5D8] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/15 space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#1496A8] hover:bg-[#2CC5D8] hover:text-[#071A36] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#1496A8]/25"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Scope on WhatsApp ({COMPANY_INFO.phoneRaw})</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-mono text-white transition-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2CC5D8]" />
                  <span>Email Brief</span>
                </a>
                <button
                  onClick={copyBrief}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-mono text-white transition-all cursor-pointer"
                >
                  {copiedBrief ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#2CC5D8]" />
                  )}
                  <span>{copiedBrief ? 'Copied!' : 'Copy Summary'}</span>
                </button>
              </div>
              <p className="font-mono text-[10px] text-[#93A6C0] text-center pt-1">
                *Preliminary timeline &amp; BOQ finalized after physical site inspection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
