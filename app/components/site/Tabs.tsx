'use client';

import { useLayoutEffect, useRef, useState } from 'react';

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  label,
}: {
  items: readonly { id: T; label: string; count?: number }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>('[aria-selected="true"]');
      if (el) setKnob({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [value]);

  return (
    <div ref={listRef} role="tablist" aria-label={label} className="tabs">
      {items.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={value === t.id} className="tab" onClick={() => onChange(t.id)}>
          {t.label}
          {t.count !== undefined && <span className="ml-1.5 text-[var(--faint)]">{t.count}</span>}
        </button>
      ))}
      <span className="tab-track" aria-hidden />
      {knob && <span className="tab-knob" aria-hidden style={{ width: knob.w, transform: `translateX(${knob.x}px)` }} />}
    </div>
  );
}
