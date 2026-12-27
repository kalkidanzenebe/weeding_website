import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Heart, Loader2 } from 'lucide-react';
import type { WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';
import { TibebDivider } from './TibebDivider';

interface RsvpProps {
  copy: WeddingCopy;
  initialName?: string;
}

interface StoredRsvp {
  name: string;
  phone: string;
  attending: 'yes' | 'no';
  guests: number;
  message: string;
  submittedAt: string;
}

function normalizePhone(raw: string): string {
  return raw.replace(/[^\d+]/g, '');
}

export function Rsvp({ copy, initialName = '' }: RsvpProps) {
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<'yes' | 'no' | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanPhone = normalizePhone(phone.trim());

    if (cleanName.length < 2) {
      setError(copy.rsvp.errorName);
      return;
    }
    if (cleanPhone.length < 9) {
      setError(copy.rsvp.errorPhone);
      return;
    }

    // Prevent accidental duplicate submissions from the same device & phone number
    let existing: StoredRsvp[] = [];
    try {
      const raw = localStorage.getItem('he_rsvps');
      existing = raw ? (JSON.parse(raw) as StoredRsvp[]) : [];
    } catch {
      existing = [];
    }

    if (existing.some((entry) => normalizePhone(entry.phone) === cleanPhone)) {
      setError(copy.rsvp.errorDuplicate);
      return;
    }

    setSubmitting(true);

    const payload: StoredRsvp = {
      name: cleanName,
      phone: phone.trim(),
      attending,
      guests: attending === 'yes' ? guests : 0,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (weddingConfig.rsvpEndpoint) {
        const res = await fetch(weddingConfig.rsvpEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Request failed');
        }
      }

      localStorage.setItem('he_rsvps', JSON.stringify([payload, ...existing]));
      setSubmitted(attending);
    } catch {
      setError(copy.rsvp.errorSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="bg-[#EADCC8]/45 py-20 sm:py-24 border-t border-[#D4AF70]/40"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#9A7539] font-medium">
            {copy.rsvp.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#722F3E]">
            {copy.rsvp.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3D2928]/80 max-w-lg mx-auto">
            {copy.rsvp.subtitle}
          </p>
          <TibebDivider className="mt-5" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-10 royal-shadow rounded-3xl border border-[#D4AF70]/65 bg-white p-6 sm:p-10"
        >
          {submitted ? (
            <div className="py-6 text-center" role="status">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F0E5] border border-[#D4AF70] text-[#722F3E]">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-[#722F3E]">
                {copy.rsvp.successTitle}
              </h3>
              <p className="mt-3 text-base text-[#3D2928]/85 max-w-md mx-auto">
                {submitted === 'yes' ? copy.rsvp.successYes : copy.rsvp.successNo}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setPhone('');
                  setMessage('');
                }}
                className="mt-7 rounded-full border border-[#D4AF70] bg-[#F7F0E5] px-6 py-2.5 text-sm font-medium text-[#722F3E] hover:bg-[#EADCC8] transition-colors cursor-pointer"
              >
                {copy.rsvp.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-sm font-medium text-[#3D2928] mb-1.5"
                >
                  {copy.rsvp.fullName} *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.rsvp.fullNamePlaceholder}
                  className="w-full rounded-xl border border-[#D4AF70]/60 bg-[#FAF6F0] px-4 py-3 text-sm text-[#3D2928] placeholder:text-[#3D2928]/45 focus:border-[#722F3E] focus:outline-none focus:ring-2 focus:ring-[#722F3E]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="rsvp-phone"
                  className="block text-sm font-medium text-[#3D2928] mb-1.5"
                >
                  {copy.rsvp.phone} *
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={copy.rsvp.phonePlaceholder}
                  className="w-full rounded-xl border border-[#D4AF70]/60 bg-[#FAF6F0] px-4 py-3 text-sm text-[#3D2928] placeholder:text-[#3D2928]/45 focus:border-[#722F3E] focus:outline-none focus:ring-2 focus:ring-[#722F3E]/15"
                />
              </div>

              <fieldset>
                <legend className="block text-sm font-medium text-[#3D2928] mb-2">
                  {copy.rsvp.attending}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-pressed={attending === 'yes'}
                    onClick={() => setAttending('yes')}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                      attending === 'yes'
                        ? 'border-[#722F3E] bg-[#722F3E] text-white shadow-sm'
                        : 'border-[#D4AF70]/60 bg-[#FAF6F0] text-[#3D2928] hover:border-[#722F3E]/50'
                    }`}
                  >
                    {copy.rsvp.yesOption}
                  </button>
                  <button
                    type="button"
                    aria-pressed={attending === 'no'}
                    onClick={() => setAttending('no')}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                      attending === 'no'
                        ? 'border-[#722F3E] bg-[#722F3E] text-white shadow-sm'
                        : 'border-[#D4AF70]/60 bg-[#FAF6F0] text-[#3D2928] hover:border-[#722F3E]/50'
                    }`}
                  >
                    {copy.rsvp.noOption}
                  </button>
                </div>
              </fieldset>

              {attending === 'yes' && (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-sm font-medium text-[#3D2928] mb-1.5"
                  >
                    {copy.rsvp.guestsCount}
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#D4AF70]/60 bg-[#FAF6F0] px-4 py-3 text-sm text-[#3D2928] focus:border-[#722F3E] focus:outline-none focus:ring-2 focus:ring-[#722F3E]/15"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block text-sm font-medium text-[#3D2928] mb-1.5"
                >
                  {copy.rsvp.message}
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.rsvp.messagePlaceholder}
                  className="w-full rounded-xl border border-[#D4AF70]/60 bg-[#FAF6F0] px-4 py-3 text-sm text-[#3D2928] placeholder:text-[#3D2928]/45 focus:border-[#722F3E] focus:outline-none focus:ring-2 focus:ring-[#722F3E]/15 resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-[#722F3E]/10 px-4 py-2.5 text-sm font-medium text-[#722F3E]"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#722F3E] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#5B2431] disabled:opacity-70 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{copy.rsvp.submitting}</span>
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4 text-[#D4AF70]" aria-hidden="true" />
                    <span>{copy.rsvp.submit}</span>
                  </>
                )}
              </button>

              {!weddingConfig.rsvpEndpoint && (
                <p className="text-center text-[11px] text-[#3D2928]/60">
                  {copy.rsvp.previewNote}
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
