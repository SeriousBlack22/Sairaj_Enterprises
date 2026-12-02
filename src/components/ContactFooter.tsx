import React from 'react';
import { Phone, Mail, MessageSquare, Printer, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, LANDMARK_WORKS, SATISFIED_CLIENTS } from '../data/sairajData';
import { SairajLogo } from './SairajLogo';

interface ContactFooterProps {
  onOpenInquiry: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenInquiry }) => {
  return (
    <>
      <footer className="no-print relative bg-[#051226] text-[#F4F7FB] border-t border-[#2CC5D8]/25 pt-16 sm:pt-20 pb-24 md:pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Executive CTA Banner */}
          <div className="rounded-3xl bg-gradient-to-br from-[#0E2F5E] via-[#0B2C59] to-[#071A36] border border-[#2CC5D8]/35 p-6 sm:p-12 mb-12 sm:mb-16 shadow-2xl relative overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="min-w-0 lg:col-span-7 space-y-3 sm:space-y-4">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#5CD9E8]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Direct Leadership Consultation</span>
                </div>
                <h2 className="font-display text-2xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Ready to Build Your Next{' '}
                  <span className="font-serif italic font-semibold text-[#2CC5D8]">
                    Institutional or Society Landmark?
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#B7C6DB] max-w-2xl">
                  Speak directly with <strong className="text-white">{COMPANY_INFO.founder}</strong>{' '}
                  for tender pre-qualifications, hospital &amp; university builds, industrial sheds,
                  and Mumbai / Navi Mumbai cooperative housing projects.
                </p>
              </div>

              <div className="min-w-0 lg:col-span-5 flex flex-col gap-3">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-between px-5 py-4 rounded-xl bg-[#1496A8] hover:bg-[#2CC5D8] hover:text-[#071A36] text-white font-bold text-sm transition-all shadow-lg"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="w-4 h-4" />
                    <span>Call {COMPANY_INFO.phoneDisplay}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageSquare className="w-4 h-4 text-[#2CC5D8]" />
                    <span>WhatsApp Executive Desk</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#93A6C0]" />
                </a>
                <button
                  onClick={onOpenInquiry}
                  className="inline-flex items-center justify-between px-5 py-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#2CC5D8]" />
                    <span className="truncate">Email {COMPANY_INFO.email}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#93A6C0] shrink-0" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 sm:pb-12 border-b border-white/12">
            <div className="space-y-4">
              <SairajLogo variant="dark" className="h-11 sm:h-12 w-auto" />
              <p className="text-xs text-[#93A6C0] leading-relaxed">
                Sairaj Enterprises — Building a Legacy. Over 25+ years of civil, institutional,
                healthcare, educational, and residential infrastructure excellence.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="font-mono uppercase tracking-widest text-[#2CC5D8] mb-3">
                Principal Desk
              </div>
              <div className="text-white font-semibold text-sm">{COMPANY_INFO.founder}</div>
              <div className="text-[#93A6C0]">Founder &amp; Managing Director</div>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="block font-mono text-[#7CE5F2] hover:underline pt-1"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="block font-mono text-[#E2EBF5] hover:text-[#2CC5D8]"
              >
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-mono uppercase tracking-widest text-[#2CC5D8] mb-3">
                Core Capabilities
              </div>
              <div className="text-[#B7C6DB]">Hospitals &amp; Medical Hostels</div>
              <div className="text-[#B7C6DB]">University Campuses &amp; Schools</div>
              <div className="text-[#B7C6DB]">MHADA &amp; Government Buildings</div>
              <div className="text-[#B7C6DB]">Concrete &amp; Bituminous Roads</div>
              <div className="text-[#B7C6DB]">CHS Towers &amp; Industrial Sheds</div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="font-mono uppercase tracking-widest text-[#2CC5D8] mb-3">
                Client Presentation Tools
              </div>
              <button
                onClick={() => window.print()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B2C59] hover:bg-[#113A73] border border-[#2CC5D8]/45 text-[#7CE5F2] font-mono text-xs cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Export PDF Dossier</span>
              </button>
              <p className="text-[11px] text-[#93A6C0] leading-relaxed">
                Designed to replace static PPTs—export a crisp A4 Credential Sheet or share the live
                interactive URL directly.
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#93A6C0] text-center sm:text-left">
            <div>© {new Date().getFullYear()} Sairaj Enterprises. All Rights Reserved.</div>
            <div>25+ Years · {COMPANY_INFO.documentedSqFt} Sq. Ft. Built · Maharashtra, India</div>
          </div>
        </div>
      </footer>

      {/* Print-Only Formal A4 Executive Credential Dossier */}
      <div className="hidden print-only p-8 bg-white text-[#0B2C59] space-y-6">
        <div className="flex items-center justify-between border-b-2 border-[#0B2C59] pb-4">
          <div className="flex items-center gap-4">
            <img
              src="/assets/logo/sairaj-logo-light.svg"
              alt="Sairaj Enterprises"
              className="h-14 w-auto"
            />
          </div>
          <div className="text-right text-xs">
            <div className="font-bold text-sm">{COMPANY_INFO.founder}</div>
            <div>{COMPANY_INFO.email}</div>
            <div className="font-mono">{COMPANY_INFO.phoneDisplay}</div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 text-[#0B2C59]">
            Documented Landmark Works (01–20)
          </h2>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-400 text-left">
                <th className="py-1 pr-2">No.</th>
                <th className="py-1 pr-2">Project Name</th>
                <th className="py-1 pr-2">Sector</th>
                <th className="py-1">Scale / Location</th>
              </tr>
            </thead>
            <tbody>
              {LANDMARK_WORKS.map((w) => (
                <tr key={w.id} className="border-b border-gray-200">
                  <td className="py-1 pr-2 font-mono">{w.code}</td>
                  <td className="py-1 pr-2">{w.title}</td>
                  <td className="py-1 pr-2">{w.sector}</td>
                  <td className="py-1">{w.scale} · {w.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 text-[#0B2C59]">
            Satisfied Institutional &amp; Cooperative Society Clients
          </h2>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {SATISFIED_CLIENTS.map((c) => (
              <div key={c.id} className="border border-gray-200 p-2 rounded">
                <div className="font-bold">{c.name}</div>
                <div className="text-gray-600">{c.address}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
