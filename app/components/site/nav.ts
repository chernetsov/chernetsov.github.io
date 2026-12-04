import type { IconName } from '@/app/components/Icon';
import { companies, profile, projects } from '@/lib/cv';

export const sections = ['about', 'focus', 'experience', 'projects', 'writing', 'contact'] as const;

export type NavLink = { id: string; href: string; label: string; icon: IconName; count?: number };

export const navLinks: NavLink[] = [
  { id: 'about', href: '/#about', label: 'About', icon: 'sliders' },
  { id: 'experience', href: '/#experience', label: 'Experience', icon: 'briefcase', count: companies.length },
  { id: 'projects', href: '/#projects', label: 'Projects', icon: 'layers', count: projects.length },
  { id: 'writing', href: '/#writing', label: 'Writing', icon: 'pen', count: 0 },
  { id: 'contact', href: '/#contact', label: 'Contact', icon: 'at' },
  { id: 'cv', href: '/cv/', label: 'CV', icon: 'file' },
];

export const socials: { href: string; label: string; icon: IconName }[] = [
  { href: `mailto:${profile.email}`, label: 'Email', icon: 'mail' },
  { href: profile.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { href: profile.github, label: 'GitHub', icon: 'github' },
];
