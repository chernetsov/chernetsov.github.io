import type { IconName } from '@/app/components/Icon';
import { companies, expertise, profile, projects } from '@/lib/cv';

export type RailItem = {
  href: string;
  label: string;
  icon: IconName;
  match?: string;
  external?: boolean;
};

export const railItems: RailItem[] = [
  { href: '/', label: 'Home', icon: 'home', match: '/' },
  { href: '/cv/', label: 'CV', icon: 'file', match: '/cv' },
  { href: '/#projects', label: 'Projects', icon: 'sparkle' },
  { href: `mailto:${profile.email}`, label: 'Email', icon: 'mail', external: true },
  { href: profile.linkedin, label: 'LinkedIn', icon: 'share', external: true },
  { href: profile.github, label: 'GitHub', icon: 'box', external: true },
];

export type NavItem = {
  id: string;
  href: string;
  label: string;
  icon: IconName;
  count?: number | string;
  countTitle?: string;
  now?: boolean;
  download?: boolean;
};

export const sections = ['about', 'focus', 'experience', 'projects', 'writing', 'contact'] as const;

export const overviewNav: NavItem[] = [
  { id: 'about', href: '/#about', label: 'About', icon: 'sliders' },
  { id: 'experience', href: '/#experience', label: 'Experience', icon: 'briefcase', count: companies.length, countTitle: `${companies.length} companies` },
  { id: 'projects', href: '/#projects', label: 'Projects', icon: 'layers', count: projects.length, countTitle: `${projects.length} projects` },
  { id: 'writing', href: '/#writing', label: 'Writing', icon: 'pen', count: 0, countTitle: 'No posts yet' },
  { id: 'contact', href: '/#contact', label: 'Contact', icon: 'at' },
];

export const focusNav: NavItem[] = expertise.map((e) => ({
  id: 'focus',
  href: '/#focus',
  label: e.title,
  icon: e.icon,
  now: 'now' in e && e.now,
}));

export const resumeNav: NavItem[] = [
  { id: 'cv', href: '/cv/', label: 'Full CV', icon: 'file' },
  { id: 'pdf', href: profile.pdf, label: 'CV.pdf', icon: 'download', download: true },
];
