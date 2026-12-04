import Link from 'next/link';
import { profile } from '@/lib/cv';
import { navLinks, socials } from './nav';

export function SiteFooter() {
  return (
    <footer className="site-footer mx-auto max-w-[1180px] px-5 pb-10 sm:px-8">
      <hr className="groove" />
      <div className="flex flex-col gap-5 pt-7 text-[14px] text-[var(--muted)] md:flex-row md:items-center md:justify-between">
        <p>
          {profile.name} <span className="text-[var(--faint)]">· {profile.location}</span>
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {navLinks.map((l) => (
            <Link key={l.id} href={l.href} className="hover:text-[var(--fg)]">
              {l.label}
            </Link>
          ))}
          {socials.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-[var(--fg)]" {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
