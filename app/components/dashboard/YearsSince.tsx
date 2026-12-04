'use client';

import { useEffect, useState } from 'react';
import { yearsSince } from '@/lib/cv';

/** Renders the build-time value, then refreshes on the client so a stale static export still shows the right number. */
export function YearsSince({ start, initial }: { start: string; initial: number }) {
  const [years, setYears] = useState(initial);
  useEffect(() => setYears(yearsSince(start)), [start]);
  return <>{years}</>;
}
