'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from '@/app/components/Icon';
import { themeLabels, useTheme } from '@/app/contexts/ThemeContext';
import { profile } from '@/lib/cv';
import { Avatar } from './Avatar';
import { navLinks, sections, socials } from './nav';

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
      setActive(current === 'focus' ? 'about' : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return active;
}

function ThemeButton({ className = '' }: { className?: string }) {
  const { theme, cycleTheme } = useTheme();
  return (
    <button type="button" onClick={cycleTheme} className={`dark-btn group ${className}`} aria-label={`Theme: ${themeLabels[theme]}. Switch theme`}>
      <Icon name="settings" size={18} strokeWidth={1.7} className="transition-transform duration-500 group-hover:rotate-90" />
      <span className="tooltip">Theme · {themeLabels[theme]}</span>
    </button>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const section = useActiveSection(isHome);
  const activeId = isHome ? section : pathname.startsWith('/cv') ? 'cv' : null;
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="navbar mx-auto flex h-[64px] max-w-[1180px] items-center gap-3 pl-3 pr-2.5">
        <Link href="/" className="flex min-w-0 items-center gap-3 rounded-[12px] pr-2" aria-label={`${profile.name} — home`}>
          <Avatar size={42} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[15px] text-[var(--fg)]">{profile.name}</span>
            <span className="block truncate text-[12.5px] text-[var(--faint)]">Software engineer · {profile.location}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="mx-auto hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.id} href={l.href} className="nav-link" data-active={activeId === l.id} aria-current={activeId === l.id ? 'true' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="dark-bar">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="dark-btn hidden sm:grid"
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <Icon name={s.icon} size={17} strokeWidth={1.7} />
                <span className="tooltip">{s.label}</span>
              </a>
            ))}
            <span className="dark-sep hidden sm:block" />
            <ThemeButton />
          </div>
          <button
            type="button"
            className="icon-btn lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            <Icon name={open ? 'close' : 'menu'} size={19} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div id="site-menu" className="menu-sheet absolute inset-x-3 top-full mt-2 sm:inset-x-5 lg:hidden" data-open={open} inert={!open}>
        <div className="navbar mx-auto max-w-[1180px] p-2.5">
          <nav aria-label="Primary" className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link key={l.id} href={l.href} className="nav-link" data-active={activeId === l.id} onClick={() => setOpen(false)}>
                <Icon name={l.icon} size={18} className="opacity-90" />
                <span className="flex-1">{l.label}</span>
                {l.count !== undefined && <span className="badge">{l.count}</span>}
              </Link>
            ))}
          </nav>
          <hr className="groove my-2.5" />
          <div className="flex gap-2 sm:hidden">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="btn-outline flex-1 justify-center px-3"
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <Icon name={s.icon} size={16} />
                {s.label}
              </a>
            ))}
          </div>
          <a href={profile.pdf} download className="btn-outline mt-2 w-full justify-center sm:mt-0">
            <Icon name="download" size={16} />
            Download CV (PDF)
          </a>
        </div>
      </div>
    </header>
  );
}
