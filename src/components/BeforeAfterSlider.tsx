import React, { useRef, useState } from 'react';
import { MoveHorizontal, CheckCircle2, Layers } from 'lucide-react';
import { BEFORE_AFTER_PAIRS } from '../data/sairajData';

export const BeforeAfterSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const pair = BEFORE_AFTER_PAIRS[activeIndex];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, Math.round(pct))));
  };

  return (
    <section
      id="transformations"
      className="relative py-16 sm:py-24 bg-[#FAF9F6] text-[#0B2C59] bg-blueprint-grid-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2C59] text-[#5CD9E8] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
              <span>03 · Real Site Transformation Lab</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B2C59]">
              From Raw RCC Shell to{' '}
              <span className="font-serif italic font-semibold text-[#1496A8]">
                Turnkey Handover.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A5E7A]">
              Swipe the blueprint caliper across our real on-site photographs to inspect masonry
              precision, plaster alignment, and final architectural finishes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {BEFORE_AFTER_PAIRS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(52);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#0B2C59] text-[#5CD9E8] border-[#0B2C59] font-bold shadow-lg'
                    : 'bg-white text-[#0B2C59] border-[#0B2C59]/15 hover:border-[#1496A8]'
                }`}
              >
                Site Case 0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="min-w-0 lg:col-span-8">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-[#0B2C59]/20 shadow-2xl select-none touch-none cursor-ew-resize bg-[#071A36]"
            >
              <img
                src={pair.afterImg}
                alt={pair.afterLabel}
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={pair.beforeImg}
                  alt={pair.beforeLabel}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#071A36]/90 backdrop-blur-md text-white font-mono text-[9px] sm:text-[11px] border border-white/15 pointer-events-none max-w-[44%] truncate">
                {pair.beforeLabel}
              </div>
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#1496A8] text-white font-mono text-[9px] sm:text-[11px] font-bold shadow pointer-events-none max-w-[44%] truncate">
                {pair.afterLabel}
              </div>

              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[#2CC5D8] shadow-[0_0_16px_rgba(44,197,216,0.9)] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B2C59] border-2 border-[#2CC5D8] text-[#5CD9E8] flex items-center justify-center shadow-2xl">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#071A36]/85 backdrop-blur-md text-[9px] sm:text-[11px] font-mono text-[#7CE5F2] border border-[#2CC5D8]/35 pointer-events-none whitespace-nowrap">
                {sliderPos}% RAW · {100 - sliderPos}% FINISHED
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4 rounded-2xl bg-[#071A36] text-[#F4F7FB] p-5 sm:p-7 border border-[#1496A8]/40 shadow-2xl space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#2CC5D8]">
                <Layers className="w-4 h-4 shrink-0" />
                <span>{pair.location}</span>
              </div>
              <h3 className="font-display text-lg sm:text-2xl font-bold text-white">
                {pair.title}
              </h3>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/15">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#93A6C0]">
                Verified Craftsmanship Milestones
              </div>
              {pair.specs.map((s) => (
                <div key={s} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2CC5D8] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#E2EBF5]">{s}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/15 space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#93A6C0]">
                <span>Slide to Compare</span>
                <span className="text-[#5CD9E8]">{sliderPos}%</span>
              </div>
              <input
                type="range"
                min={4}
                max={96}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="w-full accent-[#1496A8] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
