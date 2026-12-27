import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Language, WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { SmartImage } from './SmartImage';
import { TibebDivider } from './TibebDivider';

interface GalleryProps {
  lang: Language;
  copy: WeddingCopy;
}

export function Gallery({ lang, copy }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const photos = weddingConfig.images.gallery;

  const scrollRail = (direction: 'left' | 'right') => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.max(280, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <section
      id="gallery"
      className="bg-[#EADCC8]/45 py-20 sm:py-24 border-y border-[#D4AF70]/40 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#9A7539] font-medium">
            {copy.gallery.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#722F3E]">
            {copy.gallery.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3D2928]/80">
            {copy.gallery.subtitle}
          </p>
          <TibebDivider className="mt-5" />
        </motion.div>
      </div>

      {/* Horizontal Swipeable Carousel */}
      <div className="relative mx-auto mt-10 max-w-6xl">
        <button
          type="button"
          onClick={() => scrollRail('left')}
          className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full border border-[#D4AF70] bg-white/95 text-[#722F3E] shadow-md transition-all hover:bg-[#722F3E] hover:text-white cursor-pointer"
          aria-label="Scroll gallery left"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={railRef}
          className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth px-5 sm:px-10 pb-4"
        >
          {photos.map((photo, idx) => {
            const label = lang === 'en' ? photo.labelEn : photo.labelAm;
            return (
              <motion.button
                key={photo.src}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative shrink-0 snap-center w-[76vw] sm:w-[44vw] md:w-[300px] lg:w-[320px] aspect-[4/5] overflow-hidden rounded-2xl border border-[#D4AF70]/65 bg-white royal-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-[#722F3E]"
              >
                <SmartImage
                  src={photo.src}
                  alt={label}
                  placeholderLabel={label}
                  fileHint={`public${photo.src}`}
                  className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C1B19]/75 via-transparent to-transparent px-4 py-3 text-left">
                  <p className="text-xs font-medium tracking-wide text-[#F7F0E5]">
                    {label}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollRail('right')}
          className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full border border-[#D4AF70] bg-white/95 text-[#722F3E] shadow-md transition-all hover:bg-[#722F3E] hover:text-white cursor-pointer"
          aria-label="Scroll gallery right"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <p className="mt-2 text-center text-xs uppercase tracking-[0.2em] text-[#9A7539]">
          {copy.gallery.swipeHint}
        </p>
      </div>

      {/* Lightbox Viewer with Swipe & Keyboard Navigation */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1413]/92 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
            onClick={() => setSelectedIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (delta > 50) showPrev();
              if (delta < -50) showNext();
              touchStartX.current = null;
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-[#F7F0E5] hover:bg-white/25 cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 sm:left-6 rounded-full bg-white/15 p-2.5 text-[#F7F0E5] hover:bg-white/25 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-md sm:max-w-lg overflow-hidden rounded-2xl border border-[#D4AF70]/70 bg-[#F7F0E5] shadow-2xl"
            >
              <div className="aspect-[4/5] w-full">
                <SmartImage
                  src={photos[selectedIndex].src}
                  alt={
                    lang === 'en'
                      ? photos[selectedIndex].labelEn
                      : photos[selectedIndex].labelAm
                  }
                  placeholderLabel={
                    lang === 'en'
                      ? photos[selectedIndex].labelEn
                      : photos[selectedIndex].labelAm
                  }
                  fileHint={`public${photos[selectedIndex].src}`}
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 sm:right-6 rounded-full bg-white/15 p-2.5 text-[#F7F0E5] hover:bg-white/25 cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
