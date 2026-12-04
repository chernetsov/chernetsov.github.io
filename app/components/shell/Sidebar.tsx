'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Icon } from '@/app/components/Icon';
import { companies, experience, profile, type Role } from '@/lib/cv';
import { focusNav, overviewNav, resumeNav, type NavItem } from './nav';

export function TrafficLights() {
  return (
    <div className="flex items-center gap-[7px]" aria-hidden>
      <span className="traffic traffic-r" />
      <span className="traffic traffic-y" />
      <span className="traffic traffic-g" />
    </div>
  );
}

export function Avatar({ size = 40 }: { size?: number }) {
  return (
    <span className="avatar shrink-0" style={{ width: size, height: size }}>
      <img src={profile.photo} alt="" width={size} height={size} className="h-full w-full rounded-full object-cover" />
    </span>
  );
}

function NavRow({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate?: () => void }) {
  const inner = (
    <>
      <Icon name={item.icon} size={18} className="shrink-0 opacity-90" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.now ? (
        <span className="pill-green px-2 py-px text-[10.5px] font-medium uppercase tracking-[0.08em]">now</span>
      ) : item.count !== undefined ? (
        <span className="badge" title={item.countTitle}>
          {item.count}
        </span>
      ) : null}
    </>
  );
  if (item.download) {
    return (
      <a href={item.href} download className="nav-item" onClick={onNavigate}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={item.href} className="nav-item" data-active={active} aria-current={active ? 'true' : undefined} onClick={onNavigate}>
      {inner}
    </Link>
  );
}

function Group({ label, children, action }: { label: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="sb-group">
      <div className="mb-2 flex items-center justify-between px-1">
        <h2 className="text-[13px] text-[var(--faint)]">{label}</h2>
        {action}
      </div>
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

type TreeGroup = { key: string; label: string; roles: Role[]; leafLabel: (r: Role) => string };

const tree: TreeGroup[] = [
  ...companies
    .filter((c) => c.start >= '2014')
    .map((c) => ({ key: c.company, label: c.company, roles: c.roles, leafLabel: (r: Role) => r.short })),
  {
    key: 'earlier',
    label: 'Before 2014',
    roles: experience.filter((r) => r.start < '2014'),
    leafLabel: (r: Role) => r.company,
  },
];

function CareerTree({ query, expanded, toggle, onNavigate }: { query: string; expanded: Set<string>; toggle: (k: string) => void; onNavigate?: () => void }) {
  const q = query.trim().toLowerCase();
  const groups = useMemo(
    () =>
      tree
        .map((g) => ({
          ...g,
          visible: q
            ? g.roles.filter((r) => `${g.label} ${r.company} ${r.role} ${r.location}`.toLowerCase().includes(q))
            : g.roles,
        }))
        .filter((g) => g.visible.length > 0),
    [q],
  );

  if (groups.length === 0) {
    return <p className="px-3 py-4 text-center text-[13px] text-[var(--faint)]">No roles match “{query}”</p>;
  }

  return (
    <ul className="flex flex-col gap-0.5">
      {groups.map((g) => {
        const open = q ? true : expanded.has(g.key);
        return (
          <li key={g.key}>
            <button type="button" onClick={() => toggle(g.key)} className="tree-row w-full" aria-expanded={open}>
              <Icon name={open ? 'folderOpen' : 'folder'} size={17} className="shrink-0 text-[var(--faint)]" />
              <span className="flex-1 truncate text-left">{g.label}</span>
              <span className="badge">{g.roles.length}</span>
            </button>
            {open && (
              <ul className="tree-children">
                {g.visible.map((r) => (
                  <li key={r.id}>
                    <Link href={`/cv/#${r.id}`} className="tree-row" title={`${r.company} · ${r.role}`} onClick={onNavigate}>
                      <Icon name="file" size={15} className="shrink-0 text-[var(--faint)]" />
                      <span className="flex-1 truncate">{g.leafLabel(r)}</span>
                      <span className="font-mono text-[10.5px] text-[var(--faint)]">{r.start.slice(0, 4)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Sidebar({
  activeId,
  onToggle,
  onNavigate,
  toggleLabel,
}: {
  activeId: string | null;
  onToggle: () => void;
  onNavigate?: () => void;
  toggleLabel: string;
}) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['Superhuman', 'Grammarly']));
  const allOpen = expanded.size === tree.length;

  const toggle = (k: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });

  return (
    <div className="sidebar-inner flex h-full flex-col gap-5 overflow-y-auto overscroll-contain px-4 pb-4 pt-4">
      <div className="flex items-center justify-between pl-1">
        <TrafficLights />
        <button type="button" onClick={onToggle} className="icon-btn" aria-label={toggleLabel} title={toggleLabel}>
          <Icon name="panel" size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex items-center gap-3 px-1">
        <Avatar size={42} />
        <div className="min-w-0">
          <p className="flex items-center gap-1 truncate text-[15px] text-[var(--fg)]">{profile.name}</p>
          <a href={`mailto:${profile.email}`} className="block truncate text-[13px] text-[var(--faint)] hover:text-[var(--muted)]">
            {profile.email}
          </a>
        </div>
      </div>

      <Group label="Overview">
        {overviewNav.map((item) => (
          <NavRow key={item.id} item={item} active={activeId === item.id} onNavigate={onNavigate} />
        ))}
      </Group>

      <hr className="divider" />

      <Group label="Focus">
        {focusNav.map((item) => (
          <NavRow key={item.label} item={item} active={false} onNavigate={onNavigate} />
        ))}
      </Group>

      <hr className="divider" />

      <Group label="Resume">
        {resumeNav.map((item) => (
          <NavRow key={item.id} item={item} active={activeId === item.id} onNavigate={onNavigate} />
        ))}
      </Group>

      <hr className="divider" />

      <Group
        label="Career"
        action={
          <button
            type="button"
            onClick={() => setExpanded(allOpen ? new Set() : new Set(tree.map((g) => g.key)))}
            className="plus-btn"
            aria-label={allOpen ? 'Collapse all' : 'Expand all'}
            title={allOpen ? 'Collapse all' : 'Expand all'}
          >
            <Icon name={allOpen ? 'close' : 'plus'} size={12} strokeWidth={2} className={allOpen ? 'rotate-0 scale-90' : ''} />
          </button>
        }
      >
        <label className="field mb-2.5">
          <Icon name="search" size={17} className="shrink-0 text-[var(--faint)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles"
            aria-label="Search roles"
            className="w-full bg-transparent text-[14px] text-[var(--fg)] outline-none placeholder:text-[var(--faint)]"
          />
        </label>
        <div className="tree-box">
          <CareerTree query={query} expanded={expanded} toggle={toggle} onNavigate={onNavigate} />
        </div>
      </Group>
    </div>
  );
}
