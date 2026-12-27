import { motion } from 'framer-motion';
import { CalendarPlus, Download, Heart } from 'lucide-react';
import type { Language, WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { TibebDivider } from './TibebDivider';

interface SaveTheDateProps {
  lang: Language;
  copy: WeddingCopy;
}

// Monday-to-Sunday layout (Mon = 0 ... Sun = 6)
// Gregorian: January 1, 2027 is Friday (index 4), 31 days, wedding day = 24 (Sunday)
// Ethiopian: Tir 1, 2019 E.C. is Saturday (Jan 9, 2027, index 5), 30 days, wedding day = 16 (Sunday)
const CALENDAR_CONFIG = {
  en: {
    leadingEmpty: 4,
    totalDays: 31,
    weddingDay: 24,
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    ariaLabel: 'Wedding Day - Sunday, January 24, 2027',
  },
  am: {
    leadingEmpty: 5,
    totalDays: 30,
    weddingDay: 16,
    weekdays: ['ሰኞ', 'ማክ', 'ረቡ', 'ሐሙ', 'አር', 'ቅዳ', 'እሁ'],
    ariaLabel: 'የሰርጉ ቀን - እሁድ ጥር 16፣ 2019 ዓ.ም.',
  },
} as const;

function getCalendarUrls() {
  const title = `${weddingConfig.bride} & ${weddingConfig.groom} Wedding`;
  const location = weddingConfig.venue.hotelName
    ? `${weddingConfig.venue.hotelName}, ${weddingConfig.venue.address}`
    : weddingConfig.venue.address;
  const description = `Celebrating the wedding of ${weddingConfig.bride} & ${weddingConfig.groom} (${weddingConfig.calendarDateAm}).`;

  const dates = weddingConfig.hasConfirmedTime
    ? '20270124T110000Z/20270124T190000Z'
    : '20270124/20270125';

  const googleUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${dates}` +
    `&ctz=${encodeURIComponent(weddingConfig.timezone)}` +
    `&details=${encodeURIComponent(description)}` +
    `&location=${encodeURIComponent(location)}`;

  return { title, location, description, googleUrl };
}

function downloadIcsFile() {
  const { title, location, description } = getCalendarUrls();

  const dtStartLine = weddingConfig.hasConfirmedTime
    ? `DTSTART;TZID=${weddingConfig.timezone}:20270124T140000`
    : 'DTSTART;VALUE=DATE:20270124';
  const dtEndLine = weddingConfig.hasConfirmedTime
    ? `DTEND;TZID=${weddingConfig.timezone}:20270124T220000`
    : 'DTEND;VALUE=DATE:20270125';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hiwot and Eliyas Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-TIMEZONE:${weddingConfig.timezone}`,
    'BEGIN:VEVENT',
    'UID:hiwot-eliyas-20270124@wedding',
    dtStartLine,
    dtEndLine,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'hiwot-eliyas-wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function SaveTheDate({ lang, copy }: SaveTheDateProps) {
  const cal = CALENDAR_CONFIG[lang];
  const { googleUrl } = getCalendarUrls();

  const cells = [
    ...Array.from({ length: cal.leadingEmpty }, () => null),
    ...Array.from({ length: cal.totalDays }, (_, i) => i + 1),
  ];

  return (
    <section
      id="save-the-date"
      className="ivory-texture py-20 sm:py-24 border-b border-[#D4AF70]/40"
    >
      <div className="mx-auto max-w-md sm:max-w-lg px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#9A7539] font-medium">
            {copy.saveTheDate.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#722F3E]">
            {copy.saveTheDate.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3D2928]/80">
            {copy.saveTheDate.subtitle}
          </p>
          <TibebDivider className="mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mt-8 royal-shadow rounded-3xl border border-[#D4AF70]/70 bg-white p-5 sm:p-7"
        >
          <p className="font-serif text-2xl font-semibold text-[#722F3E]">
            {copy.saveTheDate.monthTitle}
          </p>
          <p className="mt-0.5 text-xs text-[#9A7539] tracking-wide">
            {copy.saveTheDate.ethiopianNote}
          </p>

          <div className="mt-5 grid grid-cols-7 gap-1 pb-2.5 border-b border-[#EADCC8]">
            {cal.weekdays.map((day) => (
              <span
                key={day}
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#9A7539]"
              >
                {day}
              </span>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-7 gap-y-2 gap-x-1 items-center">
            {cells.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="h-10 sm:h-11" />;
              }

              if (day === cal.weddingDay) {
                return (
                  <div
                    key={day}
                    className="relative flex h-10 sm:h-11 items-center justify-center"
                    aria-label={cal.ariaLabel}
                  >
                    <motion.span
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 2.3,
                        ease: 'easeInOut',
                      }}
                      className="relative inline-flex items-center justify-center"
                    >
                      <Heart
                        className="h-10 w-10 sm:h-11 sm:w-11 text-[#722F3E] fill-[#722F3E] drop-shadow-sm"
                        strokeWidth={1.2}
                        aria-hidden="true"
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-xs sm:text-sm font-bold text-white pb-0.5">
                        {day}
                      </span>
                    </motion.span>
                  </div>
                );
              }

              return (
                <div
                  key={day}
                  className="flex h-10 sm:h-11 items-center justify-center text-sm text-[#3D2928]/85"
                >
                  {day}
                </div>
              );
            })}
          </div>

          <p className="mt-5 pt-4 border-t border-[#EADCC8] font-serif italic text-base sm:text-lg text-[#722F3E]">
            {copy.saveTheDate.highlightCaption}
          </p>
        </motion.div>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#722F3E] px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#5B2431] focus-visible:outline-2 focus-visible:outline-[#D4AF70]"
          >
            <CalendarPlus className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
            <span>{copy.saveTheDate.addGoogle}</span>
          </a>
          <button
            type="button"
            onClick={downloadIcsFile}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF70] bg-white px-6 py-3 text-sm font-medium text-[#722F3E] transition-colors hover:bg-[#EADCC8]/40 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#722F3E]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{copy.saveTheDate.downloadIcs}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
