import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import type { Language, WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { TibebDivider } from './TibebDivider';

interface WeddingDetailsProps {
  lang: Language;
  copy: WeddingCopy;
}

export function WeddingDetails({ lang, copy }: WeddingDetailsProps) {
  const { schedule, venue } = weddingConfig;

  const arrivalText = lang === 'en' ? schedule.guestArrivalEn : schedule.guestArrivalAm;
  const ceremonyText = lang === 'en' ? schedule.ceremonyStartEn : schedule.ceremonyStartAm;
  const receptionText = lang === 'en' ? schedule.receptionStartEn : schedule.receptionStartAm;

  const hasSchedule = Boolean(arrivalText || ceremonyText || receptionText);

  return (
    <section
      id="details"
      className="ivory-texture py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#9A7539] font-medium">
            {copy.details.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#722F3E]">
            {copy.details.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3D2928]/80">
            {copy.details.subtitle}
          </p>
          <TibebDivider className="mt-5" />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1: Wedding Date */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="royal-shadow rounded-2xl border border-[#D4AF70]/55 bg-white p-6 sm:p-8 text-center flex flex-col items-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF70]/70 bg-[#F7F0E5] text-[#722F3E]">
              <CalendarDays className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#9A7539] font-semibold">
              {copy.details.dateLabel}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#722F3E]">
              {copy.details.datePrimary}
            </h3>
            <p className="mt-1.5 text-sm text-[#3D2928]/85">
              {copy.details.dateSecondary}
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#9A7539]">
              {copy.details.dateDay}
            </p>
          </motion.div>

          {/* Card 2: Arrival Time */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="royal-shadow rounded-2xl border border-[#D4AF70]/55 bg-white p-6 sm:p-8 text-center flex flex-col items-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF70]/70 bg-[#F7F0E5] text-[#722F3E]">
              <Clock className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#9A7539] font-semibold">
              {copy.details.timeLabel}
            </p>
            {hasSchedule ? (
              <div className="mt-2 space-y-1.5 text-sm text-[#3D2928]/90">
                {arrivalText && (
                  <p>
                    <span className="font-semibold text-[#722F3E]">{copy.details.arrivalPrefix}</span>{' '}
                    {arrivalText}
                  </p>
                )}
                {ceremonyText && (
                  <p>
                    <span className="font-semibold text-[#722F3E]">{copy.details.ceremonyPrefix}</span>{' '}
                    {ceremonyText}
                  </p>
                )}
                {receptionText && (
                  <p>
                    <span className="font-semibold text-[#722F3E]">{copy.details.receptionPrefix}</span>{' '}
                    {receptionText}
                  </p>
                )}
              </div>
            ) : (
              <>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#722F3E]">
                  {copy.details.timeTbdPrimary}
                </h3>
                <p className="mt-1.5 text-sm text-[#3D2928]/75">
                  {copy.details.timeTbdSecondary}
                </p>
              </>
            )}
          </motion.div>

          {/* Card 3: Hotel & Venue */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="royal-shadow rounded-2xl border border-[#D4AF70]/55 bg-white p-6 sm:p-8 text-center flex flex-col items-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF70]/70 bg-[#F7F0E5] text-[#722F3E]">
              <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#9A7539] font-semibold">
              {copy.details.venueLabel}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#722F3E]">
              {venue.hotelName || copy.details.venueTbdPrimary}
            </h3>
            {venue.hallName && (
              <p className="mt-1.5 text-sm font-medium text-[#3D2928]/90">
                {venue.hallName}
              </p>
            )}
            <p className="mt-1 text-sm text-[#3D2928]/75">
              {venue.hotelName ? venue.address : copy.details.venueCity}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
