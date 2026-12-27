import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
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

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'am' || urlLang === 'en') return urlLang;
    const saved = localStorage.getItem('he_lang');
    return saved === 'am' ? 'am' : 'en';
  });

  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('guest');
    return raw ? raw.trim() : null;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('he_lang', lang);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }, [lang]);

  const copy = CONTENT[lang];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-[#F7F0E5] text-[#3D2928]">
        {/* 1. Minimal Top Bar */}
        <Navbar lang={lang} setLang={setLang} />

        <main>
          {/* 2. Hero – Wedding Invitation */}
          <Hero copy={copy} guestName={guestName} />

          {/* 3. Save the Date – January 2027 Calendar (Mon–Sun) */}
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
        </main>

        {/* 9. Thank You & Footer */}
        <Footer copy={copy} />
      </div>
    </MotionConfig>
  );
}

export default App;
