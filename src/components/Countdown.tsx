import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { WeddingCopy } from '../data/content';
import { weddingConfig } from '../data/content';

interface CountdownProps {
  copy: WeddingCopy;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(weddingConfig.isoDateTime).getTime();
  const diff = target - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

export function Countdown({ copy }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: copy.countdown.days },
    { value: timeLeft.hours, label: copy.countdown.hours },
    { value: timeLeft.minutes, label: copy.countdown.minutes },
    { value: timeLeft.seconds, label: copy.countdown.seconds },
  ];

  return (
    <section
      id="countdown"
      className="bg-[#EADCC8]/55 py-16 sm:py-20 border-b border-[#D4AF70]/40"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#9A7539] font-medium">
            {copy.countdown.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#722F3E]">
            {timeLeft.done ? copy.countdown.startedTitle : copy.countdown.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3D2928]/80">
            {timeLeft.done ? copy.countdown.startedSub : copy.countdown.subtitle}
          </p>
        </motion.div>

        {!timeLeft.done && (
          <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="royal-shadow rounded-2xl border border-[#D4AF70]/65 bg-[#722F3E] px-4 py-5 sm:py-6"
              >
                <div className="font-serif text-4xl sm:text-5xl font-semibold text-white tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-1.5 text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#D4AF70]">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
