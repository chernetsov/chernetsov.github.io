'use client';

import { useEffect, useState } from 'react';

const TZ = 'America/Chicago';

function partsInAustin(date: Date) {
  const get = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: TZ, ...opts }).format(date);
  const [h, m, s] = get({ hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' }).split(':').map(Number);
  const day = Number(get({ day: 'numeric' }));
  const suffix = day % 10 === 1 && day !== 11 ? 'st' : day % 10 === 2 && day !== 12 ? 'nd' : day % 10 === 3 && day !== 13 ? 'rd' : 'th';
  return {
    h,
    m,
    s,
    time: get({ hour: 'numeric', minute: '2-digit' }).replace(' ', '').toLowerCase(),
    date: `${get({ weekday: 'short' })}, ${day}${suffix} ${get({ month: 'long' })}`,
  };
}

export function AustinClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const p = now ? partsInAustin(now) : null;
  const hourDeg = p ? ((p.h % 12) + p.m / 60) * 30 : 0;
  const minDeg = p ? (p.m + p.s / 60) * 6 : 0;
  const secDeg = p ? p.s * 6 : 0;

  return (
    <div className="card flex h-full items-center gap-5 p-5">
      <svg viewBox="0 0 120 120" className="h-[104px] w-[104px] shrink-0" aria-hidden>
        <circle cx="60" cy="60" r="50" className="fill-none stroke-[var(--line)]" strokeWidth="0.6" strokeDasharray="0.6 2.2" />
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1="60"
            y1={i % 3 === 0 ? 8 : 10}
            x2="60"
            y2="15"
            transform={`rotate(${i * 30} 60 60)`}
            className="stroke-[var(--fg)]"
            strokeWidth={i % 3 === 0 ? 1.4 : 1}
            strokeLinecap="round"
            opacity={i % 3 === 0 ? 0.8 : 0.45}
          />
        ))}
        {p && (
          <>
            <path d="M60 60 L58.6 36 L60 22 L61.4 36 Z" transform={`rotate(${hourDeg} 60 60)`} className="fill-none stroke-[var(--fg)]" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M60 60 L58.9 30 L60 14 L61.1 30 Z" transform={`rotate(${minDeg} 60 60)`} className="fill-none stroke-[var(--fg)]" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="60" y1="66" x2="60" y2="16" transform={`rotate(${secDeg} 60 60)`} className="stroke-[var(--faint)]" strokeWidth="0.6" />
          </>
        )}
        <circle cx="60" cy="60" r="3.2" className="fill-[var(--fg)]" />
      </svg>
      <div className="min-w-0">
        <p className="text-[13px] text-[var(--faint)]">Local time · Austin, TX</p>
        <p className="mt-1 text-[28px] font-light leading-none tracking-tight text-[var(--fg)]" suppressHydrationWarning>
          {p ? p.time : '—'}
        </p>
        <p className="mt-2 text-[14px] text-[var(--muted)]">{p ? p.date : '\u00a0'}</p>
      </div>
    </div>
  );
}
