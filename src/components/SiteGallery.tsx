import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X, Camera } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/sairajData';

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Institutional & RCC',
  'Industrial Steel',
  'Mumbai & Navi Mumbai CHS',
  'Residential Craft',
];

export const SiteGallery: React.FC = () => {
  const [activeCat, setActiveCat] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photos =
    activeCat === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCat);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, photos.length]);

  const currentPhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <section id="gallery" className="relative py-16 sm:py-24 bg-[#071A36] text-[#F4F7FB] bg-blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1496A8]/20 border border-[#2CC5D8]/40 text-[#7CE5F2] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
              <Camera className="w-3.5 h-3.5" />
              <span>06 · Verified Site Execution Archive</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Real Sites.{' '}
              <span className="font-serif italic font-semibold text-[#2CC5D8]">
                Unfiltered Proof.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#B7C6DB]">
              Authentic field photography from Sairaj Enterprises project sites—multi-storey RCC
              frames, industrial steel trusses, Mumbai &amp; Navi Mumbai society towers, and turnkey
              residences.
            </p>
          </div>

          <div className="w-full max-w-full flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCat(cat);
                  setLightboxIdx(null);
                }}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  activeCat === cat
                    ? 'bg-[#1496A8] text-white border-[#2CC5D8] font-bold shadow'
                    : 'bg-[#0B2C59] text-[#E2EBF5] border-white/12 hover:border-[#2CC5D8]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setLightboxIdx(idx)}
              className="group relative rounded-2xl overflow-hidden bg-[#0B2C59] border border-white/12 hover:border-[#2CC5D8]/70 aspect-[4/3] cursor-pointer shadow-xl"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071A36] via-[#071A36]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 p-2 rounded-lg bg-[#071A36]/80 border border-white/15 text-white sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4 text-[#2CC5D8]" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
                <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[#5CD9E8]">
                  {photo.category}
                </span>
                <h3 className="font-display font-bold text-sm sm:text-base text-white">
                  {photo.title}
                </h3>
                <p className="text-xs text-[#B7C6DB] line-clamp-1">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {currentPhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#040E1F]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl bg-[#0B2C59] border border-[#2CC5D8]/45 overflow-hidden shadow-2xl"
          >
            <button
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2.5 rounded-full bg-[#071A36]/90 text-white hover:text-[#2CC5D8] border border-white/15 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#071A36] aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className="max-h-full max-w-full object-contain"
              />
              <button
                onClick={() => setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#071A36]/85 text-white hover:text-[#2CC5D8] border border-white/15 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#071A36]/85 text-white hover:text-[#2CC5D8] border border-white/15 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 border-t border-white/15">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#2CC5D8]">
                {currentPhoto.category} · Photo {lightboxIdx + 1} / {photos.length}
              </div>
              <h3 className="font-display text-base sm:text-lg font-bold text-white mt-0.5">
                {currentPhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#B7C6DB] mt-1">{currentPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
