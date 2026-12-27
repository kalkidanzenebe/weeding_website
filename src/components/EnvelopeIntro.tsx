import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Language } from '../data/content';

interface EnvelopeIntroProps {
  lang: Language;
  onComplete: () => void;
}

// Fine blind-debossed floral pattern for luxury ivory cotton cardstock
const EMBOSSED_PATTERN = `url("data:image/svg+xml,%3Csvg width='96' height='96' viewBox='0 0 96 96' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C9B293' stroke-width='0.8' stroke-opacity='0.34'%3E%3Ccircle cx='48' cy='48' r='20'/%3E%3Cpath d='M48 12c7 11 7 20 0 28-7-8-7-17 0-28zm0 72c7-11 7-20 0-28-7 8-7 17 0 28zM12 48c11-7 20-7 28 0-8 7-17 7-28 0zm72 0c-11-7-20-7-28 0 8 7 17 7 28 0z'/%3E%3Cpath d='M22 22c6 4 8 10 8 14-4 0-10-2-14-8l6-6zm52 0l6 6c-4 6-10 8-14 8 0-4 2-10 8-14zM22 74l-6-6c4-6 10-8 14-8 0 4-2 10-8 14zm52 0c-6-4-8-10-8-14 4 0 10 2 14 8l-6 6z'/%3E%3Ccircle cx='48' cy='48' r='4.5'/%3E%3C/g%3E%3C/svg%3E")`;

const CLASSIC_EASE = [0.42, 0, 0.2, 1] as const;

export function EnvelopeIntro({ lang, onComplete }: EnvelopeIntroProps) {
  const [opening, setOpening] = useState(false);

  // Always start at the very top while the envelope covers the screen
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleOpen = () => {
    if (opening) return;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setOpening(true);
    window.setTimeout(() => {
      document.body.style.overflow = '';
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      onComplete();
    }, 2600);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={opening ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.65, delay: 1.9, ease: 'easeOut' }}
      className="fixed inset-0 z-50 overflow-hidden select-none bg-transparent"
      style={{ perspective: '1600px' }}
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation envelope"
    >
      {/* Subtle champagne warmth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212,175,112,0.16), transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Left Envelope Flap — Wedding Ivory/White Cotton Cardstock */}
      <motion.div
        initial={{ x: 0, opacity: 1 }}
        animate={opening ? { x: '-102%', opacity: 0.85 } : { x: 0, opacity: 1 }}
        transition={{ duration: 1.45, delay: 0.85, ease: CLASSIC_EASE }}
        className="absolute inset-0"
        style={{ filter: 'drop-shadow(6px 0 18px rgba(61,41,40,0.14))' }}
      >
        <div
          className="h-full w-full"
          style={{
            clipPath: 'polygon(0 0, 50% 50%, 0 100%)',
            backgroundImage: `${EMBOSSED_PATTERN}, linear-gradient(125deg, #FFFFFF 0%, #F7F0E5 58%, #EDE1D0 100%)`,
          }}
        />
      </motion.div>

      {/* Right Envelope Flap */}
      <motion.div
        initial={{ x: 0, opacity: 1 }}
        animate={opening ? { x: '102%', opacity: 0.85 } : { x: 0, opacity: 1 }}
        transition={{ duration: 1.45, delay: 0.85, ease: CLASSIC_EASE }}
        className="absolute inset-0"
        style={{ filter: 'drop-shadow(-6px 0 18px rgba(61,41,40,0.14))' }}
      >
        <div
          className="h-full w-full"
          style={{
            clipPath: 'polygon(100% 0, 100% 100%, 50% 50%)',
            backgroundImage: `${EMBOSSED_PATTERN}, linear-gradient(235deg, #FFFFFF 0%, #F7F0E5 58%, #EDE1D0 100%)`,
          }}
        />
      </motion.div>

      {/* Bottom Envelope Flap — overlaps side flaps like a real pocket */}
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={opening ? { y: '102%', opacity: 0.85 } : { y: 0, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.9, ease: CLASSIC_EASE }}
        className="absolute inset-0"
        style={{ filter: 'drop-shadow(0 -10px 22px rgba(61,41,40,0.15))' }}
      >
        <div
          className="h-full w-full"
          style={{
            clipPath: 'polygon(0 100%, 100% 100%, 50% 50%)',
            backgroundImage: `${EMBOSSED_PATTERN}, linear-gradient(0deg, #EFE4D4 0%, #FAF5ED 62%, #FFFFFF 100%)`,
          }}
        />
      </motion.div>

      {/* Top Envelope Flap — classic 3D hinged fold */}
      <motion.div
        initial={{ rotateX: 0, opacity: 1 }}
        animate={opening ? { rotateX: -175, opacity: 0.9 } : { rotateX: 0, opacity: 1 }}
        transition={{ duration: 1.35, delay: 0.35, ease: CLASSIC_EASE }}
        className="absolute inset-0"
        style={{
          transformOrigin: 'top center',
          backfaceVisibility: 'hidden',
          filter: 'drop-shadow(0 14px 26px rgba(61,41,40,0.22))',
        }}
      >
        <div
          className="h-full w-full"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 50%)',
            backgroundImage: `${EMBOSSED_PATTERN}, linear-gradient(180deg, #FFFFFF 0%, #F9F2E8 60%, #ECE0CF 100%)`,
          }}
        />
      </motion.div>

      {/* Delicate Champagne-Gold Diagonal Seams & Foil Frame */}
      <motion.div
        initial={{ opacity: 0.9 }}
        animate={opening ? { opacity: 0 } : { opacity: 0.9 }}
        transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="goldSeamIvory" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF70" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#B98262" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D4AF70" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <line x1="0" y1="0" x2="50" y2="50" stroke="url(#goldSeamIvory)" strokeWidth="0.3" />
          <line x1="100" y1="0" x2="50" y2="50" stroke="url(#goldSeamIvory)" strokeWidth="0.3" />
          <line x1="0" y1="100" x2="50" y2="50" stroke="url(#goldSeamIvory)" strokeWidth="0.22" strokeOpacity="0.55" />
          <line x1="100" y1="100" x2="50" y2="50" stroke="url(#goldSeamIvory)" strokeWidth="0.22" strokeOpacity="0.55" />
        </svg>

        <div className="absolute inset-3.5 sm:inset-6 rounded-xl border border-[#D4AF70]/45" />
        <div className="absolute inset-5 sm:inset-8 rounded-lg border border-[#D4AF70]/25" />
      </motion.div>

      {/* Top Foil-Stamped Heading */}
      <motion.div
        initial={{ opacity: 0.9 }}
        animate={opening ? { opacity: 0, y: -8 } : { opacity: 0.9, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 top-12 sm:top-16 text-center px-6"
      >
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.38em] text-[#722F3E]/85 font-medium">
          {lang === 'en' ? 'Wedding Invitation' : 'የሰርግ ግብዣ'}
        </p>
      </motion.div>

      {/* Center Deep Burgundy Wax Seal Button */}
      <motion.div
        initial={{ opacity: 1, scale: 1, y: 0 }}
        animate={
          opening
            ? { opacity: 0, scale: 1.08, y: -12 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: 0.55, ease: 'easeInOut' }}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.045 }}
          whileTap={{ scale: 0.96 }}
          animate={{
            filter: [
              'drop-shadow(0 12px 24px rgba(61,41,40,0.34))',
              'drop-shadow(0 14px 32px rgba(114,47,62,0.45))',
              'drop-shadow(0 12px 24px rgba(61,41,40,0.34))',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-[#722F3E]"
          aria-label={
            lang === 'en'
              ? 'Tap the burgundy wax seal to open invitation'
              : 'ግብዣውን ለመክፈት ማህተሙን ይንኩ'
          }
        >
          <svg
            viewBox="0 0 140 140"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="burgundyWaxRim" cx="32%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#A64B5E" />
                <stop offset="40%" stopColor="#722F3E" />
                <stop offset="82%" stopColor="#4F1D28" />
                <stop offset="100%" stopColor="#351119" />
              </radialGradient>
              <radialGradient id="burgundyWaxWell" cx="62%" cy="65%" r="70%">
                <stop offset="0%" stopColor="#85394A" />
                <stop offset="55%" stopColor="#6B2938" />
                <stop offset="100%" stopColor="#481923" />
              </radialGradient>
              <linearGradient id="burgundyGloss" x1="20%" y1="10%" x2="70%" y2="60%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Organic hand-poured Deep Burgundy wax silhouette */}
            <path
              d="M70 5 C84 3, 96 12, 106 19 C117 27, 130 37, 132 52 C133 65, 137 79, 130 92 C123 105, 112 115, 100 124 C87 132, 72 137, 57 132 C42 128, 27 122, 18 109 C9 96, 6 80, 9 65 C11 51, 14 36, 24 26 C35 14, 53 7, 70 5 Z"
              fill="url(#burgundyWaxRim)"
            />
            {/* Soft top-left wax sheen */}
            <ellipse
              cx="52"
              cy="34"
              rx="28"
              ry="14"
              transform="rotate(-22 52 34)"
              fill="url(#burgundyGloss)"
            />
            {/* Debossed inner stamp circle */}
            <circle
              cx="70"
              cy="70"
              r="43"
              fill="url(#burgundyWaxWell)"
              stroke="#3B131C"
              strokeWidth="2.2"
            />
            {/* Champagne-gold dusted stamp ring */}
            <circle
              cx="70"
              cy="70"
              r="39.5"
              fill="none"
              stroke="#D4AF70"
              strokeWidth="1.4"
              strokeOpacity="0.88"
            />
            <circle
              cx="70"
              cy="70"
              r="35.5"
              fill="none"
              stroke="#F7F0E5"
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
          </svg>

          {/* Embossed gold/ivory script monogram */}
          <span
            className="relative z-10 font-script-en text-[36px] sm:text-[42px] text-[#F7F0E5] tracking-tight"
            style={{
              textShadow: '0 1px 2px rgba(0,0,0,0.45)',
            }}
          >
            H&amp;E
          </span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0.7 }}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-8 text-[11px] uppercase tracking-[0.28em] text-[#722F3E]/85 font-medium"
        >
          {lang === 'en' ? 'Tap the seal to open' : 'ለመክፈት ማህተሙን ይንኩ'}
        </motion.p>
      </motion.div>

      {/* Bottom Foil-Stamped Date Line */}
      <motion.div
        initial={{ opacity: 0.85 }}
        animate={opening ? { opacity: 0, y: 10 } : { opacity: 0.85, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-10 sm:bottom-14 text-center px-6"
      >
        <p className="font-serif italic text-base sm:text-lg tracking-wide text-[#722F3E]/85">
          {lang === 'en'
            ? 'Hiwot & Eliyas · January 24, 2027'
            : 'ህይወት እና ኤልያስ · ጥር 16፣ 2019 ዓ.ም.'}
        </p>
      </motion.div>
    </motion.div>
  );
}
