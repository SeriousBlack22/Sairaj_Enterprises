import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Building2, Compass, ShieldCheck, Calculator } from 'lucide-react';
import { COMPANY_INFO, Sector } from '../data/sairajData';

interface HeroSectionProps {
  onSelectSector: (sector: Sector) => void;
  onJumpToEstimator: () => void;
  onExploreWorks: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectSector,
  onJumpToEstimator,
  onExploreWorks,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cursorCoords, setCursorCoords] = useState({ x: 480, y: 320 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    const nodes = Array.from({ length: 20 }, (_, i) => ({
      x: ((i * 137) % 100) / 100,
      y: ((i * 73) % 100) / 100,
      speed: 0.00012 + (i % 5) * 0.00004,
      h: 36 + (i % 4) * 30,
    }));

    const isDesktopPointer = window.matchMedia('(pointer: fine)').matches;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const gridSize = width < 640 ? 48 : 64;
      ctx.strokeStyle = 'rgba(44, 197, 216, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      nodes.forEach((n) => {
        n.y -= n.speed;
        if (n.y < -0.15) n.y = 1.15;
        const px = n.x * width;
        const py = n.y * height;

        ctx.strokeStyle = 'rgba(44, 197, 216, 0.25)';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py - n.h);
        ctx.stroke();

        ctx.fillStyle = 'rgba(44, 197, 216, 0.65)';
        ctx.fillRect(px - 1.5, py - n.h - 1.5, 3, 3);
      });

      if (isDesktopPointer) {
        const cx = cursorCoords.x;
        const cy = cursorCoords.y;
        ctx.strokeStyle = 'rgba(44, 197, 216, 0.22)';
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, height);
        ctx.moveTo(0, cy);
        ctx.lineTo(width, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = 'rgba(44, 197, 216, 0.55)';
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [cursorCoords.x, cursorCoords.y]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorCoords({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  const quickSectors: Sector[] = [
    'Healthcare',
    'Education',
    'Government',
    'Infrastructure',
    'Industrial & Banking',
    'Residential',
  ];

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-hidden bg-[#071A36]"
    >
      {/* Background Architectural Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero/hero-architecture.jpg"
          alt="Monumental Concrete and Steel Architecture"
          className="w-full h-full object-cover object-center opacity-45 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A36] via-[#0B2C59]/85 to-[#071A36]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A36] via-transparent to-[#071A36]/75" />
      </div>

      {/* Interactive Blueprint Canvas */}
      <canvas
        ref={canvasRef}
        className="no-print absolute inset-0 w-full h-full z-10 pointer-events-none"
      />

      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-8">
        {/* Compact Mobile + Desktop Telemetry Bar */}
        <div className="flex items-center justify-between py-2 px-3.5 sm:px-4 rounded-lg bg-[#0B2C59]/70 backdrop-blur-md border border-[#2CC5D8]/25 font-mono text-[10px] sm:text-[11px] text-[#B7C6DB] mb-6 sm:mb-8">
          <div className="flex items-center gap-2 sm:gap-3 truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-[#2CC5D8] animate-pulse shrink-0" />
            <span className="text-[#F4F7FB] truncate">SAIRAJ ENTERPRISES · 25+ YRS LEGACY</span>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <span>
              <span className="hidden sm:inline">PRINCIPAL: </span>
              <strong className="text-[#2CC5D8]">{COMPANY_INFO.founder}</strong>
            </span>
            <span className="hidden md:inline">
              BLUEPRINT REF: X:{cursorCoords.x} / Y:{cursorCoords.y}
            </span>
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="grid lg:grid-cols-12 gap-7 sm:gap-10 items-end">
          <div className="min-w-0 lg:col-span-8 space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1496A8]/20 border border-[#2CC5D8]/45 text-[#7CE5F2] font-mono text-[10px] sm:text-xs tracking-[0.14em] uppercase"
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>Civil &amp; Institutional Engineering</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-display text-[2.1rem] sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F4F7FB] leading-[1.05]"
            >
              Engineering Landmarks.{' '}
              <span className="font-serif italic font-semibold text-[#2CC5D8] block sm:inline">
                Building a Legacy.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="text-sm sm:text-lg text-[#E2EBF5]/90 max-w-2xl leading-relaxed"
            >
              Founded by <strong className="text-white">{COMPANY_INFO.founder}</strong>, Sairaj
              Enterprises delivers high-integrity infrastructure—from{' '}
              <span className="text-[#5CD9E8] font-medium">90,000 sq. ft. medical hostels</span> and{' '}
              <span className="text-[#5CD9E8] font-medium">government headquarters</span> to{' '}
              <span className="text-[#5CD9E8] font-medium">22 km university concrete roads</span>{' '}
              and premier <span className="text-[#5CD9E8] font-medium">Mumbai &amp; Navi Mumbai</span>{' '}
              institutions.
            </motion.p>

            {/* Primary Interactive CTAs — Full-Width Stack on Mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1"
            >
              <button
                onClick={onExploreWorks}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1496A8] hover:bg-[#2CC5D8] hover:text-[#071A36] text-white font-bold text-xs sm:text-sm tracking-wide uppercase transition-all shadow-xl shadow-[#1496A8]/30 cursor-pointer"
              >
                <span>Explore 20 Landmark Works</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <button
                onClick={onJumpToEstimator}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0B2C59]/85 hover:bg-[#113A73] border border-[#2CC5D8]/45 text-[#F4F7FB] font-semibold text-xs sm:text-sm tracking-wide transition-all cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-[#2CC5D8]" />
                <span>Interactive Scope &amp; BOQ Planner</span>
              </button>
            </motion.div>

            {/* Clean Wrapping Sector Pills */}
            <div className="pt-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93A6C0] mb-2">
                Jump Directly to Sector Credentials:
              </div>
              <div className="flex flex-wrap gap-2">
                {quickSectors.map((sector) => (
                  <button
                    key={sector}
                    onClick={() => onSelectSector(sector)}
                    className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-white/8 hover:bg-[#1496A8]/30 border border-white/15 hover:border-[#2CC5D8]/70 text-xs text-[#F4F7FB]/90 hover:text-[#7CE5F2] transition-all cursor-pointer"
                  >
                    {sector}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Leadership & Trust Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="min-w-0 lg:col-span-4 bg-[#0B2C59]/85 backdrop-blur-xl border border-[#2CC5D8]/35 rounded-2xl p-5 sm:p-6 space-y-4 sm:space-y-5 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-white/15 pb-3.5">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2CC5D8]">
                  Principal Leadership
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                  {COMPANY_INFO.founder}
                </div>
                <div className="text-xs text-[#B7C6DB] mt-0.5">
                  Founder &amp; Managing Director
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#2CC5D8]/15 border border-[#2CC5D8]/35">
                <ShieldCheck className="w-5 h-5 text-[#2CC5D8]" />
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-[#E2EBF5]">
              <div className="flex items-start justify-between gap-3 py-1.5 border-b border-white/10">
                <span className="text-[#93A6C0] shrink-0">Flagship Clients</span>
                <span className="font-mono text-[#7CE5F2] text-right">TIFR · MHADA · Van-Bhavan</span>
              </div>
              <div className="flex items-start justify-between gap-3 py-1.5 border-b border-white/10">
                <span className="text-[#93A6C0] shrink-0">Footprint</span>
                <span className="font-mono text-white text-right">Mumbai · Navi Mumbai · Nashik · Wardha</span>
              </div>
              <div className="flex items-center justify-between gap-3 py-1.5">
                <span className="text-[#93A6C0] shrink-0">Direct Line</span>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="font-mono font-semibold text-[#2CC5D8] hover:underline text-right"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-[#071A36]/75 border border-white/10 p-3 flex items-center gap-3">
              <Building2 className="w-5 h-5 text-[#2CC5D8] shrink-0" />
              <p className="text-[11px] text-[#B7C6DB] leading-relaxed">
                Trusted by research institutes, cooperative banks, state departments, and 9+
                registered housing societies across MMR.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Metric Strip — Uniform Height 2x2 Grid on Mobile */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-8 mt-8 sm:mt-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {[
            { value: '25+ Yrs', label: 'Field Experience', sub: 'Leadership Track Record' },
            { value: '3.96L+', label: 'Sq. Ft. Built-Up', sub: 'Hospitals, Hostels & Banks' },
            { value: '25.5+ Km', label: 'Road Networks', sub: 'Incl. 22 km Campus Road' },
            { value: '12+ Clients', label: 'Mumbai & MMR', sub: 'TIFR, BTRA, MSCB & CHS' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-[#0B2C59]/80 backdrop-blur-md border border-white/15 hover:border-[#2CC5D8]/60 p-3.5 sm:p-5 transition-colors"
            >
              <div className="font-display text-xl sm:text-3xl font-extrabold text-[#2CC5D8]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">{stat.label}</div>
              <div className="font-mono text-[10px] text-[#93A6C0] mt-0.5 line-clamp-1">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
