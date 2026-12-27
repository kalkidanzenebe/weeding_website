import { Heart, Phone, Send } from 'lucide-react';
import type { WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { TibebDivider } from './TibebDivider';

interface FooterProps {
  copy: WeddingCopy;
}

export function Footer({ copy }: FooterProps) {
  const phoneContacts = [
    { label: copy.footer.brideLabel, phone: weddingConfig.contacts.bride },
    { label: copy.footer.groomLabel, phone: weddingConfig.contacts.groom },
    { label: copy.footer.familyLabel, phone: weddingConfig.contacts.family },
  ].filter((item) => item.phone.trim().length > 0);

  const hasTelegram = weddingConfig.contacts.telegram.trim().length > 0;
  const hasAnyContact = phoneContacts.length > 0 || hasTelegram;

  return (
    <footer className="relative bg-[#3D2928] text-[#F7F0E5] border-t-2 border-[#D4AF70]/65">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20 text-center">
        <p className="inline-flex items-center gap-2 font-serif text-3xl sm:text-4xl font-semibold tracking-[0.16em] text-[#D4AF70]">
          <span>H</span>
          <Heart className="h-5 w-5 fill-[#D4AF70] text-[#D4AF70]" aria-hidden="true" />
          <span>E</span>
        </p>

        <h2 className="mt-5 font-serif text-3xl sm:text-5xl font-medium text-white">
          {copy.footer.title}
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#EADCC8]/90">
          {copy.footer.message}
        </p>

        <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#D4AF70]">
          {copy.footer.closing}
        </p>

        {hasAnyContact && (
          <>
            <TibebDivider light className="my-8" />
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF70] font-medium">
              {copy.footer.contactsTitle}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {phoneContacts.map((contact) => (
                <a
                  key={contact.label}
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#722F3E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#8A3B4C] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
                  <span>
                    {copy.footer.call} ({contact.label})
                  </span>
                </a>
              ))}
              {hasTelegram && (
                <a
                  href={weddingConfig.contacts.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF70]/55 px-5 py-2.5 text-sm font-medium text-[#F7F0E5] hover:bg-white/10 transition-colors"
                >
                  <Send className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
                  <span>{copy.footer.telegram}</span>
                </a>
              )}
            </div>
          </>
        )}

        <TibebDivider light className="my-8" />

        <p className="text-xs tracking-widest text-[#EADCC8]/80 uppercase">
          {copy.footer.dateLine}
        </p>
      </div>
    </footer>
  );
}
