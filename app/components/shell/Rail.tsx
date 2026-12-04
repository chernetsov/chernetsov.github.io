'use client';

import Link from 'next/link';
import { Icon } from '@/app/components/Icon';
import { themeLabels, useTheme } from '@/app/contexts/ThemeContext';
import { railItems } from './nav';

export function RailLink({
  item,
  active,
  tooltipSide = 'right',
}: {
  item: (typeof railItems)[number];
  active: boolean;
  tooltipSide?: 'right' | 'top';
}) {
  const className = 'rail-btn';
  const content = (
    <>
      <Icon name={item.icon} size={19} strokeWidth={1.7} />
      <span className={`tooltip tooltip-${tooltipSide}`}>{item.label}</span>
    </>
  );
  if (item.external) {
    return (
      <a
        href={item.href}
        className={className}
        aria-label={item.label}
        {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} data-active={active} aria-label={item.label} aria-current={active ? 'page' : undefined}>
      {content}
    </Link>
  );
}

export function ThemeButton({ tooltipSide = 'right', className = '' }: { tooltipSide?: 'right' | 'top'; className?: string }) {
  const { theme, cycleTheme } = useTheme();
  return (
    <button onClick={cycleTheme} className={`rail-tile ${className}`} aria-label={`Theme: ${themeLabels[theme]}. Switch theme`}>
      <Icon name="settings" size={19} strokeWidth={1.7} className="transition-transform duration-500 group-hover:rotate-90" />
      <span className={`tooltip tooltip-${tooltipSide}`}>Theme · {themeLabels[theme]}</span>
    </button>
  );
}

export function Rail({ isActive }: { isActive: (match?: string) => boolean }) {
  const { theme } = useTheme();
  return (
    <aside className="rail-col sticky top-5 z-20 hidden h-[calc(100dvh-2.5rem)] w-[62px] shrink-0 flex-col gap-2.5 lg:flex print:hidden">
      <div className="pill flex min-h-0 flex-1 flex-col items-center p-[6px]">
        <nav aria-label="Primary" className="rail flex min-h-0 w-full flex-1 flex-col items-center gap-2 py-2.5">
          <Link href="/" aria-label="Misha Chernetsov — home" className="grid h-10 w-10 place-items-center text-[var(--rail-fg)]">
            <Icon name="logo" size={24} strokeWidth={1.25} />
          </Link>
          <span className="mb-1.5 mt-0.5 h-px w-7 bg-white/10" />
          {railItems.map((item) => (
            <RailLink key={item.label} item={item} active={isActive(item.match)} />
          ))}
        </nav>
        <span className="rail-extra mt-4 h-px w-7 bg-[var(--line)]" />
        <span className="rail-extra vtext my-5">Chernetsov nav</span>
      </div>
      <div className="pill flex flex-col items-center gap-4 p-[6px] pt-5">
        <span className="rail-extra vtext">Theme {themeLabels[theme]}</span>
        <span className="rail-extra h-px w-7 bg-[var(--line)]" />
        <ThemeButton className="group" />
      </div>
    </aside>
  );
}
