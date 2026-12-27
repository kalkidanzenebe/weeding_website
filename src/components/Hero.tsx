import { motion } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import type { WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { SmartImage } from './SmartImage';
import { TibebDivider } from './TibebDivider';

interface HeroProps {
  copy: WeddingCopy;
  guestName?: string | null;
  revealed?: boolean;
}

const EASE_CLASSIC = [0.22, 1, 0.36, 1] as const;

export function Hero({ copy, guestName, revealed = true }: HeroProps) {
  const venueDisplay = weddingConfig.venue.hotelName
    ? `${weddingConfig.venue.hotelName} · Debre Birhan`
    : copy.hero.defaultLocation;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end justify-center overflow-hidden bg-[#2A1518]"
    >
      {/* Full-screen actual couple photograph positioned so both faces sit clearly above text */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0.8 }}
        animate={
          revealed
            ? { scale: 1, opacity: 1 }
            : { scale: 1.08, opacity: 0.8 }
        }
        transition={{ duration: 1.6, ease: EASE_CLASSIC }}
        className="absolute inset-0"
      >
        <SmartImage
          src={weddingConfig.images.hero}
          alt={`${copy.hero.bride} and ${copy.hero.groom}`}
          dark
          className="h-full w-full object-cover object-[center_12%]"
        />
        {/* Bottom-focused gradient keeps both faces bright and clear while keeping text crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(31,14,17,0.28) 0%, rgba(31,14,17,0.06) 30%, rgba(31,14,17,0.52) 60%, rgba(31,14,17,0.9) 100%)',
          }}
        />
      </motion.div>

      {/* Delicate champagne-gold invitation frame fades in smoothly */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={
          revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }
        }
        transition={{ duration: 1.1, delay: 0.12, ease: EASE_CLASSIC }}
        className="pointer-events-none absolute inset-3.5 sm:inset-7 rounded-2xl border border-[#D4AF70]/42"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl px-6 pb-14 pt-64 sm:pb-16 sm:pt-72 text-center text-[#F7F0E5]">
        {guestName && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE_CLASSIC }}
            className="mb-2 inline-block rounded-full border border-[#D4AF70]/65 bg-[#722F3E]/70 px-4 py-1 text-xs sm:text-sm tracking-wide text-[#F7F0E5] backdrop-blur-sm"
          >
            {copy.hero.guestPrefix}{' '}
            <span className="font-semibold text-[#EADCC8]">{guestName}</span>
          </motion.p>
        )}

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.15, ease: EASE_CLASSIC }}
          className="font-serif italic text-base sm:text-xl tracking-wide text-[#EADCC8]"
        >
          {copy.hero.greeting}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE_CLASSIC }}
          className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#D4AF70]"
        >
          {copy.hero.heading}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={
            revealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 24, scale: 0.96 }
          }
          transition={{ duration: 1.05, delay: 0.38, ease: EASE_CLASSIC }}
          className="font-script-en mt-1.5 text-5xl sm:text-7xl font-normal tracking-wide text-white drop-shadow-md leading-[1.12]"
        >
          {copy.hero.bride}{' '}
          <span className="text-[#D4AF70]">&amp;</span>{' '}
          {copy.hero.groom}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={
            revealed
              ? { opacity: 1, scaleX: 1 }
              : { opacity: 0, scaleX: 0.6 }
          }
          transition={{ duration: 0.9, delay: 0.58, ease: EASE_CLASSIC }}
          className="my-3.5"
        >
          <TibebDivider light />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.95, delay: 0.72, ease: EASE_CLASSIC }}
          className="space-y-1"
        >
          <p className="font-serif text-lg sm:text-2xl tracking-wide text-white">
            {copy.hero.dateGregorian}
          </p>
          <p className="text-xs sm:text-sm tracking-wide text-[#EADCC8]" translate="no">
            {copy.hero.dateEthiopian}
          </p>
          <p className="mx-auto mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-[#F7F0E5]/88">
            {copy.hero.invitationMessage}
          </p>
          <p className="pt-2 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#EADCC8]">
            <MapPin className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
            <span>{venueDisplay}</span>
          </p>
        </motion.div>
      </div>

      {/* Subtle scroll indicator enters last */}
      <motion.a
        href="#save-the-date"
        initial={{ opacity: 0, y: 10 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: 1.1, duration: 0.85, ease: EASE_CLASSIC }}
        className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5 text-[10px] uppercase tracking-[0.22em] text-[#EADCC8]/85 hover:text-[#D4AF70] transition-colors"
      >
        <span>{copy.hero.scrollHint}</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
