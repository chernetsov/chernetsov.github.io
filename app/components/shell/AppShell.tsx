'use client';

import { ReactNode, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Icon } from '@/app/components/Icon';
import { profile } from '@/lib/cv';
import { Rail, RailLink, ThemeButton } from './Rail';
import { Sidebar, TrafficLights } from './Sidebar';
import { overviewNav, railItems, sections } from './nav';

const crumbLabels: Record<string, string> = Object.fromEntries(overviewNav.map((n) => [n.id, n.label]));

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(enabled ? 'about' : null);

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

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const activeSection = useActiveSection(isHome);
  const activeId = isHome ? activeSection : pathname.startsWith('/cv') ? 'cv' : null;
  const crumb = activeId === 'cv' ? ['Resume', 'Full CV'] : isHome ? ['Overview', crumbLabels[activeId ?? 'about']] : [profile.name, 'Blog'];
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isActive = (match?: string) =>
    !!match && (match === '/' ? pathname === '/' : pathname.startsWith(match));

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <div className="app mx-auto flex max-w-[1500px] gap-2.5 p-2.5 sm:p-4 lg:gap-3 lg:p-5">
      <Rail isActive={isActive} />

      <div className="shell relative flex min-w-0 flex-1 gap-0 p-1.5 lg:p-2" data-collapsed={collapsed}>
        <div
          className={`drawer-backdrop fixed inset-0 z-40 lg:hidden ${drawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden
        />
        <aside
          id="sidebar"
          aria-label="Site sections"
          className={`sidebar print:hidden ${drawerOpen ? 'is-open' : ''}`}
          inert={!isDesktop && !drawerOpen}
        >
          <Sidebar
            activeId={activeId}
            onToggle={() => (isDesktop ? setCollapsed(true) : setDrawerOpen(false))}
            onNavigate={() => setDrawerOpen(false)}
            toggleLabel={isDesktop ? 'Hide sidebar' : 'Close sections'}
          />
        </aside>

        <main className="panel relative min-w-0 flex-1">
          <div className="mobile-bar flex items-center justify-between gap-3 px-4 pb-1 pt-4 sm:px-6 lg:hidden print:hidden">
            <div className="flex min-w-0 items-center gap-4">
              <TrafficLights />
              <p className="truncate text-[14px] text-[var(--faint)]">
                {crumb[0]}
                <span className="mx-1.5 opacity-60">/</span>
                <span className="text-[var(--fg)]">{crumb[1]}</span>
              </p>
            </div>
            <button
              type="button"
              className="icon-btn icon-btn-lg"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open sections"
              aria-controls="sidebar"
              aria-expanded={drawerOpen}
            >
              <Icon name="menu" size={20} strokeWidth={1.6} />
            </button>
          </div>
          {collapsed && (
            <div className="sticky top-[calc(1.75rem+1px)] z-10 hidden h-0 lg:block print:hidden">
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                className="icon-btn icon-btn-lg absolute left-4 top-0"
                aria-label="Show sidebar"
                title="Show sidebar"
              >
                <Icon name="panel" size={18} strokeWidth={1.5} />
              </button>
            </div>
          )}
          <div className="panel-content px-4 pb-28 pt-5 sm:px-8 sm:pt-7 lg:px-10 lg:pb-14 lg:pt-10 xl:px-12">{children}</div>
        </main>
      </div>

      <nav aria-label="Primary" className="dock fixed inset-x-0 bottom-3 z-30 mx-auto flex w-max items-center gap-1 p-1.5 lg:hidden print:hidden">
        {railItems.map((item) => (
          <RailLink key={item.label} item={item} active={isActive(item.match)} tooltipSide="top" />
        ))}
        <span className="mx-0.5 h-6 w-px bg-white/10" />
        <ThemeButton tooltipSide="top" className="group rail-tile-sm" />
      </nav>
    </div>
  );
}
