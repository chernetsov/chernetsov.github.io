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
    <div className="flex items-center gap-5">
      <div className="clock-face h-[84px] w-[84px] shrink-0">
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
          <defs>
            <filter id="hand-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodOpacity="0.3" />
            </filter>
          </defs>
          {Array.from({ length: 60 }, (_, i) => (
            <line
              key={i}
              x1="60"
              y1={i % 5 === 0 ? 9 : 11}
              x2="60"
              y2={i % 15 === 0 ? 18 : 14}
              transform={`rotate(${i * 6} 60 60)`}
              className="stroke-[var(--fg)]"
              strokeWidth={i % 5 === 0 ? 1.6 : 0.6}
              strokeLinecap="round"
              opacity={i % 5 === 0 ? 0.75 : 0.3}
            />
          ))}
          {p && (
            <g filter="url(#hand-shadow)">
              <path d="M60 64 L57.6 40 L60 28 L62.4 40 Z" transform={`rotate(${hourDeg} 60 60)`} className="fill-[var(--fg-num)]" />
              <path d="M60 64 L58.4 34 L60 17 L61.6 34 Z" transform={`rotate(${minDeg} 60 60)`} className="fill-[var(--fg-num)]" />
              <line x1="60" y1="70" x2="60" y2="16" transform={`rotate(${secDeg} 60 60)`} stroke="var(--green-dot)" strokeWidth="1" />
            </g>
          )}
          <circle cx="60" cy="60" r="3.6" className="fill-[var(--fg-num)]" />
          <circle cx="60" cy="60" r="1.4" fill="var(--green-dot)" />
        </svg>
      </div>
      <div className="min-w-0">
        <p className="eyebrow">Local time · Austin, TX</p>
        <p className="stat-num mt-1.5 text-[32px]" suppressHydrationWarning>
          {p ? p.time : '—'}
        </p>
        <p className="mt-1.5 text-[14px] text-[var(--muted)]">{p ? p.date : '\u00a0'}</p>
      </div>
    </div>
  );
}
