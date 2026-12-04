'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Icon } from '@/app/components/Icon';
import { companies, formatDuration, formatPeriod, type Company } from '@/lib/cv';

const tabs = [
  { id: 'all', label: 'All roles', filter: () => true },
  { id: 'recent', label: 'Grammarly · Superhuman', filter: (c: Company) => c.start >= '2014' },
  { id: 'earlier', label: 'Before 2014', filter: (c: Company) => c.start < '2014' },
] as const;

const initialVisible = 3;

export function Tabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: readonly { id: T; label: string; count?: number }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div role="tablist" className="tabs">
      {items.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} className="tab" onClick={() => onChange(t.id)}>
          {t.label}
          {t.count !== undefined && <span className="ml-1.5 text-[var(--faint)]">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

function CompanyCard({ c, current }: { c: Company; current: boolean }) {
  const duration = formatDuration(c.start, c.end);
  return (
    <li className="tl-item relative pl-7 sm:pl-9">
      <span className={`tl-dot ${current ? 'tl-dot-current' : ''}`} aria-hidden />
      <div className="card card-hover p-4 sm:p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-2 text-[17px] text-[var(--fg)]">
              {c.company}
              {current && <span className="pill-green px-2 py-px text-[11px] font-medium">Current</span>}
            </h3>
            <p className="mt-0.5 text-[14px] text-[var(--muted)]">{c.roles.length > 1 ? `${c.roles.length} roles` : c.headline}</p>
          </div>
          <div className="shrink-0 text-[13px] text-[var(--faint)] sm:text-right">
            <p className="tabular-nums text-[var(--muted)]">{formatPeriod(c.start, c.end)}</p>
            <p className="mt-0.5 flex items-center gap-1 sm:justify-end">
              <Icon name="pin" size={13} />
              {c.location}
              {duration && <span className="before:mx-1.5 before:content-['·']">{duration}</span>}
            </p>
          </div>
        </div>
        {c.roles.length > 1 && (
          <ol className="sub-tl mt-4">
            {c.roles.map((r) => (
              <li key={r.id} className="relative pl-5">
                <Link href={`/cv/#${r.id}`} className="group flex flex-col gap-0.5 rounded-[10px] px-2.5 py-1.5 transition-colors hover:bg-[var(--nav-hover)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-[14px] text-[var(--fg)]">{r.role}</span>
                  <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--faint)]">{formatPeriod(r.start, r.end)}</span>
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
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const t = tabs.find((x) => x.id === tab)!;
    const q = query.trim().toLowerCase();
    return companies.filter(
      (c) =>
        t.filter(c) &&
        (!q || `${c.company} ${c.location} ${c.roles.map((r) => `${r.role} ${r.location}`).join(' ')}`.toLowerCase().includes(q)),
    );
  }, [tab, query]);

  const collapsible = tab === 'all' && !query && filtered.length > initialVisible;
  const visible = collapsible && !expanded ? filtered.slice(0, initialVisible) : filtered;

  return (
    <div>
      <Tabs
        items={tabs.map((t) => ({ id: t.id, label: t.label, count: companies.filter(t.filter).length }))}
        value={tab}
        onChange={(id) => setTab(id)}
      />
      <label className="field mt-5 max-w-md">
        <Icon name="search" size={17} className="shrink-0 text-[var(--faint)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search company, role or city"
          aria-label="Search experience"
          className="w-full bg-transparent text-[14px] text-[var(--fg)] outline-none placeholder:text-[var(--faint)]"
        />
      </label>

      {visible.length ? (
        <ol className="timeline mt-6 flex flex-col gap-3">
          {visible.map((c) => (
            <CompanyCard key={c.company} c={c} current={c.end === null} />
          ))}
        </ol>
      ) : (
        <div className="empty-box mt-6">
          <p className="text-[14px] text-[var(--faint)]">Nothing matches “{query}”.</p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        {collapsible && (
          <button type="button" onClick={() => setExpanded((v) => !v)} className="btn-outline">
            {expanded ? 'Show less' : `Show ${filtered.length - initialVisible} more`}
            <Icon name="chevronDown" size={15} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
          </button>
        )}
        <Link href="/cv/" className="btn-outline">
          Full CV
          <Icon name="arrowRight" size={15} />
        </Link>
      </div>
    </div>
  );
}
