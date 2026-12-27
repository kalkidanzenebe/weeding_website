import { motion } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import type { WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { SmartImage } from './SmartImage';
import { TibebDivider } from './TibebDivider';

interface HeroProps {
  copy: WeddingCopy;
  guestName?: string | null;
}

export function Hero({ copy, guestName }: HeroProps) {
  const venueDisplay = weddingConfig.venue.hotelName
    ? `${weddingConfig.venue.hotelName} · Addis Ababa`
    : copy.hero.defaultLocation;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end sm:items-center justify-center overflow-hidden bg-[#3D2928]"
    >
      {/* Full-screen actual couple photograph */}
      <motion.div
        initial={{ scale: 1.04, opacity: 0.92 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <SmartImage
          src={weddingConfig.images.hero}
          alt={`${copy.hero.bride} and ${copy.hero.groom}`}
          dark
          className="h-full w-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241315]/90 via-[#2F181B]/45 to-[#241315]/48" />
      </motion.div>

      {/* Delicate champagne-gold invitation frame */}
      <div
        className="pointer-events-none absolute inset-3.5 sm:inset-7 rounded-2xl border border-[#D4AF70]/42"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl px-6 pb-20 pt-24 sm:py-24 text-center text-[#F7F0E5]">
        {guestName && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-3 inline-block rounded-full border border-[#D4AF70]/65 bg-[#722F3E]/65 px-4 py-1 text-xs sm:text-sm tracking-wide text-[#F7F0E5] backdrop-blur-sm"
          >
            {copy.hero.guestPrefix}{' '}
            <span className="font-semibold text-[#EADCC8]">{guestName}</span>
          </motion.p>
        )}

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05 }}
          className="font-serif italic text-lg sm:text-2xl tracking-wide text-[#EADCC8]"
        >
          {copy.hero.greeting}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF70]"
        >
          {copy.hero.heading}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="font-script-en mt-3 text-6xl sm:text-8xl font-normal tracking-wide text-white drop-shadow-sm leading-[1.15]"
        >
          {copy.hero.bride}{' '}
          <span className="text-[#D4AF70]">&amp;</span>{' '}
          {copy.hero.groom}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="my-5"
        >
          <TibebDivider light />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="space-y-1.5"
        >
          <p className="font-serif text-xl sm:text-2xl tracking-wide text-white">
            {copy.hero.dateGregorian}
          </p>
          <p className="text-sm sm:text-base tracking-wide text-[#EADCC8]">
            {copy.hero.dateEthiopian}
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#F7F0E5]/88">
            {copy.hero.invitationMessage}
          </p>
          <p className="pt-2.5 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#EADCC8]/90">
            <MapPin className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
            <span>{venueDisplay}</span>
          </p>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#save-the-date"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5 text-[10px] uppercase tracking-[0.22em] text-[#EADCC8]/85 hover:text-[#D4AF70] transition-colors"
      >
        <span>{copy.hero.scrollHint}</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5 text-[#D4AF70]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
