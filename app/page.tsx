import type { ReactNode } from 'react';
import Link from 'next/link';
import { Icon, type IconName } from '@/app/components/Icon';
import { AustinClock } from '@/app/components/dashboard/AustinClock';
import { ExperienceExplorer } from '@/app/components/dashboard/ExperienceExplorer';
import { YearsSince } from '@/app/components/dashboard/YearsSince';
import { Avatar } from '@/app/components/shell/Sidebar';
import {
  careerStart,
  companies,
  ctoCount,
  experience,
  expertise,
  grammarlyStart,
  profile,
  projects,
  yearsSince,
} from '@/lib/cv';

function SectionHeader({ id, title, subtitle, action }: { id: string; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        {subtitle && <p className="page-sub mt-1.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function StatCard({
  label,
  value,
  pill,
  up = false,
  className = '',
}: {
  label: string;
  value: ReactNode;
  pill: string;
  up?: boolean;
  className?: string;
}) {
  return (
    <div className={`card flex h-full flex-col justify-between p-4 sm:p-5 ${className}`}>
      <p className="text-[15px] text-[var(--fg)]">{label}</p>
      <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-2 sm:mt-6">
        <span className="stat-num">{value}</span>
        <span className="pill-green mb-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-medium sm:mb-3.5">
          {up && <Icon name="arrowUp" size={12} strokeWidth={2.2} />}
          {pill}
        </span>
      </div>
    </div>
  );
}

function ContactCard({ icon, label, value, href, download }: { icon: IconName; label: string; value: string; href: string; download?: boolean }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className="card card-hover group flex items-center gap-4 p-4"
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...(download ? { download: true } : {})}
    >
      <span className="icon-tile">
        <Icon name={icon} size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-[var(--faint)]">{label}</span>
        <span className="block truncate text-[15px] text-[var(--fg)]">{value}</span>
      </span>
      <Icon
        name={download ? 'download' : 'arrowUpRight'}
        size={16}
        className="shrink-0 text-[var(--faint)] transition-transform group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
      />
    </a>
  );
}

export default function Home() {
  const grammarlyRoles = experience.filter((r) => r.start >= grammarlyStart).length;

  return (
    <div className="flex flex-col gap-16 lg:gap-20">
      <section id="about" aria-labelledby="about-title" className="scroll-mt-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="lg:hidden">
              <Avatar size={52} />
            </span>
            <div>
              <h1 id="about-title" className="page-title">
                {profile.name}
              </h1>
              <p className="page-sub mt-1.5">Software Engineer Based In Austin, TX</p>
            </div>
          </div>
          <a href={`mailto:${profile.email}`} className="btn-dark">
            <Icon name="mail" size={16} />
            {profile.email}
          </a>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
          <StatCard
            label="Years in industry"
            value={<YearsSince start={careerStart} initial={yearsSince(careerStart)} />}
            pill={`since ${careerStart.slice(0, 4)}`}
            up
          />
          <StatCard
            label="Years at Grammarly · Superhuman"
            value={<YearsSince start={grammarlyStart} initial={yearsSince(grammarlyStart)} />}
            pill={`${grammarlyRoles} roles`}
          />
          <StatCard label="Companies" value={companies.length} pill={`${ctoCount}× CTO`} />
          <AustinClock />
        </div>

        <div className="mt-3 flex flex-wrap gap-2.5">
          <Link href="/cv/" className="btn-outline">
            See full CV
            <Icon name="arrowRight" size={15} />
          </Link>
          <a href={profile.pdf} download className="btn-outline">
            Download PDF
            <Icon name="download" size={15} />
          </a>
        </div>

        <div className="card mt-10 p-5 sm:p-7">
          <p className="mb-3 text-[13px] text-[var(--faint)]">About</p>
          <div className="max-w-3xl space-y-3 text-[17px] leading-relaxed text-[var(--muted)] sm:text-[18px]">
            <p>
              I am a software engineer based in <span className="text-[var(--fg)]">Austin, TX</span>.
            </p>
            <p>
              Currently consumed by <span className="text-[var(--fg)]">agentic AI</span> 🤖, but with background in data, developer platforms,
              distributed systems.
            </p>
            <p>I received my M.S. in Computer Science from Moscow Institute of Physics and Technology (MIPT).</p>
          </div>
        </div>
      </section>

      <section id="focus" aria-labelledby="focus-title" className="scroll-mt-6">
        <SectionHeader id="focus" title="Focus" subtitle="Areas Of Expertise" />
        <div className="grid gap-3 md:grid-cols-2">
          {expertise.map((area) => (
            <div key={area.title} className="card card-hover flex gap-4 p-5">
              <span className="icon-tile">
                <Icon name={area.icon} size={18} />
              </span>
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-2 text-[16px] text-[var(--fg)]">
                  {area.title}
                  {'now' in area && area.now && (
                    <span className="pill-green inline-flex items-center gap-1.5 px-2 py-px text-[11px] font-medium uppercase tracking-[0.08em]">
                      <span className="live-dot" />
                      now
                    </span>
                  )}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--muted)]">{area.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-title" className="scroll-mt-6">
        <SectionHeader id="experience" title="Experience" subtitle="From Netcracker In 2005 To Superhuman Today" />
        <ExperienceExplorer />
      </section>

      <section id="projects" aria-labelledby="projects-title" className="scroll-mt-6">
        <SectionHeader id="projects" title="Projects" subtitle="Personal Sites For Friends And Family" />
        <div className="grid gap-4 xl:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="card card-hover group flex flex-col p-2.5">
              <a href={project.href} tabIndex={-1} aria-hidden className="project-media block aspect-[32/15] overflow-hidden">
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  className="project-img h-full w-full object-cover object-top transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.03]"
                />
              </a>
              <div className="flex flex-1 flex-col gap-3 p-3 pt-4">
                <h3 className="text-[18px] text-[var(--fg)]">
                  <a href={project.href} className="hover:underline hover:decoration-[var(--line)] hover:underline-offset-4">
                    <span className="mr-2">{project.emoji}</span>
                    {project.title}
                  </a>
                </h3>
                <p className="flex-1 text-[14px] leading-relaxed text-[var(--muted)]">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} className="chip">
                      {link.label}
                      <Icon name="arrowUpRight" size={12} className="text-[var(--faint)]" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="writing" aria-labelledby="writing-title" className="scroll-mt-6">
        <SectionHeader id="writing" title="Writing" />
        <div className="empty-box">
          <span className="icon-tile">
            <Icon name="pen" size={18} />
          </span>
          <p className="mt-3 text-[15px] text-[var(--muted)]">No posts yet</p>
          <p className="mt-1 text-[13px] text-[var(--faint)]">Nothing published here yet.</p>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-6">
        <SectionHeader id="contact" title="Contact" />
        <div className="grid gap-3 md:grid-cols-2">
          <ContactCard icon="mail" label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <ContactCard icon="linkedin" label="LinkedIn" value={profile.linkedinLabel} href={profile.linkedin} />
          <ContactCard icon="github" label="GitHub" value="github.com/chernetsov" href={profile.github} />
          <ContactCard icon="file" label="CV" value="Misha Chernetsov, CV.pdf" href={profile.pdf} download />
        </div>
      </section>
    </div>
  );
}
