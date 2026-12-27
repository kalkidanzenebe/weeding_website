import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import type { Language } from '../data/content';
import { weddingConfig } from '../data/content';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export function Navbar({ lang, setLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F0E5]/95 backdrop-blur-md border-b border-[#D4AF70]/60 shadow-sm'
          : 'bg-gradient-to-b from-[#2A1B1A]/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className={`inline-flex items-center gap-1.5 font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] transition-colors ${
            scrolled ? 'text-[#722F3E]' : 'text-[#F7F0E5]'
          }`}
          aria-label={`${weddingConfig.bride} and ${weddingConfig.groom}`}
        >
          <span>H</span>
          <Heart className="h-3.5 w-3.5 text-[#D4AF70] fill-[#D4AF70]" aria-hidden="true" />
          <span>E</span>
        </a>

        <div
          className={`inline-flex items-center rounded-full p-0.5 text-xs font-medium border transition-colors ${
            scrolled
              ? 'border-[#D4AF70]/75 bg-white/90'
              : 'border-[#D4AF70]/65 bg-[#2A1B1A]/40 backdrop-blur-sm'
          }`}
          role="group"
          aria-label="Language selector"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded-full px-3 py-1 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF70] ${
              lang === 'en'
                ? 'bg-[#722F3E] text-white shadow-sm'
                : scrolled
                ? 'text-[#3D2928] hover:text-[#722F3E]'
                : 'text-[#F7F0E5]/90 hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('am')}
            className={`rounded-full px-3 py-1 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF70] ${
              lang === 'am'
                ? 'bg-[#722F3E] text-white shadow-sm'
                : scrolled
                ? 'text-[#3D2928] hover:text-[#722F3E]'
                : 'text-[#F7F0E5]/90 hover:text-white'
            }`}
          >
            አማርኛ
          </button>
        </div>
      </div>
    </header>
  );
}
