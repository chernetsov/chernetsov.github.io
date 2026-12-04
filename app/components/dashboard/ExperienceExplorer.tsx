'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Icon } from '@/app/components/Icon';
import { CareerTree, roleMatches } from '@/app/components/site/CareerTree';
import { Tabs } from '@/app/components/site/Tabs';
import { companies, experience, formatDuration, formatPeriod, type Company } from '@/lib/cv';

const tabs = [
  { id: 'all', label: 'All roles', filter: () => true },
  { id: 'recent', label: 'Grammarly · Superhuman', filter: (c: Company) => c.start >= '2014' },
  { id: 'earlier', label: 'Before 2014', filter: (c: Company) => c.start < '2014' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const initialVisible = 3;

function CompanyCard({ c, current }: { c: Company; current: boolean }) {
  const duration = formatDuration(c.start, c.end);
  return (
    <li className="tl-item relative pl-8 sm:pl-10">
      <span className={`tl-dot ${current ? 'tl-dot-current' : ''}`} aria-hidden />
      <div className="card card-hover p-5 sm:p-6">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-2.5 text-[19px] text-[var(--fg)]">
              {c.company}
              {current && <span className="pill-green px-2.5 py-0.5 text-[12px] font-medium">Current</span>}
            </h3>
            <p className="mt-1 text-[15px] text-[var(--muted)]">{c.roles.length > 1 ? `${c.roles.length} roles` : c.headline}</p>
          </div>
          <div className="shrink-0 text-[13.5px] text-[var(--faint)] sm:text-right">
            <p className="tabular-nums text-[var(--muted)]">{formatPeriod(c.start, c.end)}</p>
            <p className="mt-1 flex items-center gap-1 sm:justify-end">
              <Icon name="pin" size={13} />
              {c.location}
              {duration && <span className="before:mx-1.5 before:content-['·']">{duration}</span>}
            </p>
          </div>
        </div>
        {c.roles.length > 1 && (
          <ol className="sub-tl mt-5">
            {c.roles.map((r) => (
              <li key={r.id} className="relative pl-5">
                <Link
                  href={`/cv/#${r.id}`}
                  className="flex flex-col gap-0.5 rounded-[10px] px-3 py-2 transition-colors hover:bg-[var(--hover)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span className="text-[15px] text-[var(--fg)]">{r.role}</span>
                  <span className="shrink-0 text-[13px] tabular-nums text-[var(--faint)]">{formatPeriod(r.start, r.end)}</span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </li>
  );
}

export function ExperienceExplorer() {
  const [tab, setTab] = useState<TabId>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const t = tabs.find((x) => x.id === tab)!;
    const q = query.trim().toLowerCase();
    return companies.filter((c) => t.filter(c) && (!q || c.roles.some((r) => roleMatches(r, q))));
  }, [tab, query]);

  const collapsible = tab === 'all' && !query && filtered.length > initialVisible;
  const visible = collapsible && !expanded ? filtered.slice(0, initialVisible) : filtered;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-8">
      <aside className="card p-4 lg:sticky lg:top-[104px]">
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="eyebrow">Career</p>
          <span className="badge" title={`${experience.length} roles`}>
            {experience.length}
          </span>
        </div>
        <label className="field mb-3">
          <Icon name="search" size={18} className="shrink-0 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles or cities"
            aria-label="Search experience"
            className="w-full bg-transparent text-[15px] text-[var(--fg)] outline-none placeholder:text-[var(--faint)]"
          />
        </label>
        <div className="subpanel p-1.5">
          <CareerTree query={query} hrefFor={(r) => `/cv/#${r.id}`} />
        </div>
      </aside>

      <div className="min-w-0">
        <Tabs
          label="Filter experience"
          items={tabs.map((t) => ({ id: t.id, label: t.label, count: companies.filter(t.filter).length }))}
          value={tab}
          onChange={setTab}
        />

        {visible.length ? (
          <ol className="timeline mt-2 flex flex-col gap-4">
            {visible.map((c) => (
              <CompanyCard key={c.company} c={c} current={c.end === null} />
            ))}
          </ol>
        ) : (
          <div className="empty-box mt-7 min-h-[180px]">
            <p className="text-[15px] text-[var(--faint)]">Nothing matches “{query}”.</p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 pl-8 sm:pl-10">
          {collapsible && (
            <button type="button" onClick={() => setExpanded((v) => !v)} className="btn-outline">
              {expanded ? 'Show less' : `Show ${filtered.length - initialVisible} more`}
              <Icon name="chevronDown" size={16} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
            </button>
          )}
          <Link href="/cv/" className="btn-outline">
            Full CV
            <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
