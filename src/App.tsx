import { useEffect, useMemo, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { CONTENT } from './data/content';
import type { Language } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SaveTheDate } from './components/SaveTheDate';
import { Countdown } from './components/Countdown';
import { WeddingDetails } from './components/WeddingDetails';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Rsvp } from './components/Rsvp';
import { Footer } from './components/Footer';
import { EnvelopeIntro } from './components/EnvelopeIntro';

export function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [lang, setLang] = useState<Language>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang');
      if (urlLang === 'am' || urlLang === 'en') return urlLang;
      const saved = localStorage.getItem('he_lang');
      return saved === 'am' ? 'am' : 'en';
    } catch {
      return 'en';
    }
  });

  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('guest');
    return raw ? raw.trim() : null;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('he_lang', lang);
    } catch {
      // Ignore storage errors in restricted in-app browsers
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    } catch {
      // Ignore history API errors in restricted webviews
    }
  }, [lang]);

  const copy = CONTENT[lang];

  return (
    <MotionConfig reducedMotion="user">
      <div
        translate="no"
        className="notranslate min-h-screen overflow-x-hidden bg-[#F7F0E5] text-[#3D2928]"
      >
        {introOpen && (
          <EnvelopeIntro lang={lang} onComplete={() => setIntroOpen(false)} />
        )}

        {/* 1. Minimal Top Bar */}
        <Navbar lang={lang} setLang={setLang} />

        <motion.main
          key={lang}
          initial={{ opacity: 0.45 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {/* 2. Hero – Wedding Invitation */}
          <Hero copy={copy} guestName={guestName} revealed={!introOpen} />

          {/* 3. Save the Date – January 2027 / ጥር 2019 Calendar */}
          <SaveTheDate lang={lang} copy={copy} />

          {/* 4. Live Countdown Timer */}
          <Countdown copy={copy} />

          {/* 5. Wedding Event Details */}
          <WeddingDetails lang={lang} copy={copy} />

          {/* 6. Wedding Gallery (Swipeable Left → Right) */}
          <Gallery lang={lang} copy={copy} />

          {/* 7. Location & Directions */}
          <Location copy={copy} />

          {/* 8. RSVP – Join Our Celebration */}
          <Rsvp copy={copy} initialName={guestName ?? ''} />
        </motion.main>

        {/* 9. Thank You & Footer */}
        <Footer copy={copy} />
      </div>
    </MotionConfig>
  );
}

export default App;
