'use client';

import { useMemo, useState } from 'react';
import { Icon } from '@/app/components/Icon';
import { companies, experience, type Role } from '@/lib/cv';

type Group = { key: string; label: string; roles: Role[]; leafLabel: (r: Role) => string };

export const careerGroups: Group[] = [
  ...companies
    .filter((c) => c.start >= '2014')
    .map((c) => ({ key: c.company, label: c.company, roles: c.roles, leafLabel: (r: Role) => r.short })),
  { key: 'earlier', label: 'Before 2014', roles: experience.filter((r) => r.start < '2014'), leafLabel: (r: Role) => r.company },
];

export const roleMatches = (r: Role, q: string) => `${r.company} ${r.role} ${r.location}`.toLowerCase().includes(q);

export function CareerTree({
  query = '',
  hrefFor,
  selectedId,
  onSelect,
}: {
  query?: string;
  hrefFor: (r: Role) => string;
  selectedId?: string | null;
  onSelect?: (r: Role) => void;
}) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['Superhuman', 'Grammarly']));
  const q = query.trim().toLowerCase();

  const groups = useMemo(
    () =>
      careerGroups
        .map((g) => ({ ...g, visible: q ? g.roles.filter((r) => roleMatches(r, q)) : g.roles }))
        .filter((g) => g.visible.length > 0),
    [q],
  );

  const toggle = (k: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });

  if (groups.length === 0) {
    return <p className="px-3 py-5 text-center text-[14px] text-[var(--faint)]">No roles match “{query}”</p>;
  }

  return (
    <ul className="flex flex-col gap-0.5">
      {groups.map((g) => {
        const open = q ? true : expanded.has(g.key) || g.roles.some((r) => r.id === selectedId);
        return (
          <li key={g.key}>
            <button type="button" onClick={() => toggle(g.key)} className="tree-row" aria-expanded={open}>
              <Icon name={open ? 'folderOpen' : 'folder'} size={18} className="shrink-0 text-[var(--faint)]" />
              <span className="flex-1 truncate">{g.label}</span>
              <span className="badge">{g.roles.length}</span>
            </button>
            {open && (
              <ul className="tree-children flex flex-col gap-0.5">
                {g.visible.map((r) => (
                  <li key={r.id}>
                    <a
                      href={hrefFor(r)}
                      className="tree-row"
                      data-selected={selectedId === r.id}
                      title={`${r.company} · ${r.role}`}
                      onClick={() => onSelect?.(r)}
                    >
                      <Icon name={selectedId === r.id ? 'folderOpen' : 'folder'} size={16} className="shrink-0 text-[var(--faint)]" />
                      <span className="flex-1 truncate text-[14.5px]">{g.leafLabel(r)}</span>
                      <span className="font-mono text-[11px] text-[var(--faint)]">{r.start.slice(0, 4)}</span>
                    </a>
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
