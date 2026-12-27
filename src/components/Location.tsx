import { motion } from 'framer-motion';
import { Car, Compass, ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { TibebDivider } from './TibebDivider';

interface LocationProps {
  copy: WeddingCopy;
}

export function Location({ copy }: LocationProps) {
  const { venue } = weddingConfig;

  return (
    <section id="location" className="ivory-texture py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#9A7539] font-medium">
            {copy.location.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#722F3E]">
            {copy.location.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3D2928]/80">
            {copy.location.subtitle}
          </p>
          <TibebDivider className="mt-5" />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 royal-shadow rounded-2xl border border-[#D4AF70]/55 bg-white p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F0E5] border border-[#D4AF70]/70 text-[#722F3E]">
                  <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#722F3E]">
                    {venue.hotelName || copy.details.venueCity}
                  </h3>
                  {venue.hallName && (
                    <p className="mt-0.5 text-sm font-medium text-[#3D2928]/90">
                      {venue.hallName}
                    </p>
                  )}
                  {venue.hotelName && (
                    <p className="mt-1 text-sm text-[#3D2928]/80">
                      {copy.details.venueCity}
                    </p>
                  )}
                </div>
              </div>

              {venue.landmark || venue.parking ? (
                <div className="mt-6 space-y-4 border-t border-[#EADCC8] pt-5">
                  {venue.landmark && (
                    <div className="flex items-start gap-3">
                      <Compass className="h-4 w-4 mt-1 shrink-0 text-[#B98262]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7539]">
                          {copy.location.landmarkTitle}
                        </p>
                        <p className="mt-0.5 text-sm text-[#3D2928]/85">
                          {venue.landmark}
                        </p>
                      </div>
                    </div>
                  )}
                  {venue.parking && (
                    <div className="flex items-start gap-3">
                      <Car className="h-4 w-4 mt-1 shrink-0 text-[#B98262]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7539]">
                          {copy.location.parkingTitle}
                        </p>
                        <p className="mt-0.5 text-sm text-[#3D2928]/85">
                          {venue.parking}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-6 border-t border-[#EADCC8] pt-5 text-sm text-[#3D2928]/75">
                  {copy.location.venuePendingNote}
                </p>
              )}
            </div>

            <div className="mt-7 space-y-3">
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#722F3E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5B2431]"
              >
                <ExternalLink className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
                <span>{copy.location.openMap}</span>
              </a>
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF70] bg-[#FAF6F0] px-6 py-3 text-sm font-semibold text-[#722F3E] transition-colors hover:bg-[#EADCC8]/60"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{copy.location.getDirections}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 royal-shadow overflow-hidden rounded-2xl border border-[#D4AF70]/55 bg-white min-h-[280px] sm:min-h-[360px]"
          >
            <iframe
              title="Wedding Hotel Location Map"
              src={venue.mapEmbedUrl}
              className="h-full w-full min-h-[280px] sm:min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
