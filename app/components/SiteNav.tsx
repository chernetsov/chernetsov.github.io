import Link from 'next/link';
import { ThemeSwitcher } from '@/app/components/ThemeSwitcher';

export function SiteNav() {
  return (
    <nav id="top" className="site-nav" aria-label="Main">
      <Link href="/" aria-label="Misha Chernetsov, home" className="mr-auto">
        <svg className="signature" aria-hidden="true" width="67" height="44" viewBox="0 0 74 48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.3">
          <path pathLength="1" d="M3 35C10 18 15 9 18 9c3 0-5 23-4 26C20 23 31 6 33 7c3 1-13 32-6 32 5 0 15-13 19-18" />
          <path pathLength="1" d="M59 18C70-3 46 11 40 27c-7 20 18 6 30-6" />
        </svg>
      </Link>
      <Link href="/#work">Work</Link>
      <Link href="/#projects">Projects</Link>
      <Link href="/#expertise" className="hidden sm:block">Expertise</Link>
      <Link href="/cv/" className="inline-flex items-center gap-1">
        CV <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M4 3h9v9" /></svg>
      </Link>
      <span className="h-4 w-px bg-line" />
      <ThemeSwitcher />
    </nav>
  );
}
