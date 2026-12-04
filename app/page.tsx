import type { ReactNode } from 'react';
import Link from 'next/link';
import { Icon, type IconName } from '@/app/components/Icon';
import { AustinClock } from '@/app/components/dashboard/AustinClock';
import { ExperienceExplorer } from '@/app/components/dashboard/ExperienceExplorer';
import { YearsSince } from '@/app/components/dashboard/YearsSince';
import { Avatar } from '@/app/components/site/Avatar';
import { careerStart, companies, ctoCount, experience, expertise, grammarlyStart, profile, projects, yearsSince } from '@/lib/cv';

function SectionHeader({ id, eyebrow, title, action }: { id: string; eyebrow: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow mb-2">{eyebrow}</p>
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

function StatCard({ label, value, pill, up = false, big = false }: { label: string; value: ReactNode; pill: string; up?: boolean; big?: boolean }) {
  return (
    <div className={`card flex flex-col justify-between ${big ? 'flex-1 p-6 sm:p-7' : 'h-full p-5 sm:p-6'}`}>
      <p className="text-[16px] text-[var(--fg)]">{label}</p>
      <div className={`flex flex-wrap items-end gap-x-4 gap-y-2 ${big ? 'mt-10' : 'mt-7'}`}>
        <span className={`stat-num ${big ? 'text-[84px] sm:text-[104px]' : 'text-[60px] sm:text-[68px]'}`}>{value}</span>
        <span className={`pill-green px-2.5 py-1 text-[13px] font-medium ${big ? 'mb-3 sm:mb-4' : 'mb-2'}`}>
          {up && <Icon name="arrowUp" size={13} strokeWidth={2.2} />}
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
        <span className="eyebrow block">{label}</span>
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
    <div className="flex flex-col gap-24 lg:gap-28">
      <section id="about" aria-labelledby="about-title" className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="card flex flex-col p-6 sm:p-9">
          <div className="flex items-center gap-5">
            <Avatar size={92} />
            <div className="min-w-0">
              <h1 id="about-title" className="page-title">
                {profile.name}
              </h1>
              <p className="mt-2 text-[15px] text-[var(--muted)]">Software Engineer Based In Austin, TX</p>
            </div>
          </div>

          <div className="mt-8 max-w-[38rem] space-y-3 text-[17px] leading-relaxed text-[var(--muted)] sm:text-[18px]">
            <p>
              I am a software engineer based in <span className="text-[var(--fg)]">Austin, TX</span>.
            </p>
            <p>
              Currently consumed by <span className="text-[var(--fg)]">agentic AI</span> 🤖, but with background in data, developer platforms,
              distributed systems.
            </p>
            <p>I received my M.S. in Computer Science from Moscow Institute of Physics and Technology (MIPT).</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-dark">
              <Icon name="mail" size={17} />
              {profile.email}
            </a>
            <a href={profile.pdf} download className="btn-outline">
              Download CV
              <Icon name="download" size={16} />
            </a>
          </div>

          <div className="min-h-8 flex-1" />
          <hr className="groove mb-6" />
          <AustinClock />
        </div>

        <div className="flex flex-col gap-4">
          <StatCard
            big
            label="Years in industry"
            value={<YearsSince start={careerStart} initial={yearsSince(careerStart)} />}
            pill={`since ${careerStart.slice(0, 4)}`}
            up
          />
          <Link href="/cv/" className="btn-outline w-full shrink-0 justify-between">
            See full CV
            <Icon name="arrowRight" size={16} />
          </Link>
          <div className="grid grid-cols-2 gap-4">
            <StatCard
              label="Years at Grammarly · Superhuman"
              value={<YearsSince start={grammarlyStart} initial={yearsSince(grammarlyStart)} />}
              pill={`${grammarlyRoles} roles`}
            />
            <StatCard label="Companies" value={companies.length} pill={`${ctoCount}× CTO`} />
          </div>
        </div>
      </section>

      <section id="focus" aria-labelledby="focus-title">
        <SectionHeader id="focus" eyebrow="Focus" title="Areas of expertise" />
        <div className="grid gap-4 md:grid-cols-2">
          {expertise.map((area) => (
            <div key={area.title} className="card card-hover flex gap-5 p-6">
              <span className="icon-tile">
                <Icon name={area.icon} size={19} />
              </span>
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-2.5 text-[18px] text-[var(--fg)]">
                  {area.title}
                  {'now' in area && area.now && (
                    <span className="pill-green gap-1.5 px-2 py-0.5 text-[11.5px] font-medium uppercase tracking-[0.08em]">
                      <span className="live-dot" />
                      now
                    </span>
                  )}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{area.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-title">
        <SectionHeader id="experience" eyebrow="Experience" title="From Netcracker in 2005 to Superhuman today" />
        <ExperienceExplorer />
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <SectionHeader id="projects" eyebrow="Projects" title="Sites for friends and family" />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="card card-hover group flex flex-col p-3">
              <a href={project.href} tabIndex={-1} aria-hidden className="media block aspect-[32/15]">
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.03]"
                />
              </a>
              <div className="flex flex-1 flex-col gap-3 px-3 pb-3 pt-5">
                <h3 className="text-[19px] text-[var(--fg)]">
                  <a href={project.href} className="hover:underline hover:decoration-[var(--faint)] hover:underline-offset-4">
                    <span className="mr-2">{project.emoji}</span>
                    {project.title}
                  </a>
                </h3>
                <p className="flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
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

      <div className="grid gap-x-8 gap-y-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <section id="writing" aria-labelledby="writing-title" className="flex flex-col">
          <SectionHeader id="writing" eyebrow="Writing" title="Notes" />
          <div className="empty-box min-h-[220px] flex-1">
            <span className="icon-tile">
              <Icon name="pen" size={18} />
            </span>
            <p className="mt-4 text-[16px] text-[var(--muted)]">No posts yet</p>
            <p className="mt-1 text-[14px] text-[var(--faint)]">Nothing published here yet.</p>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <SectionHeader id="contact" eyebrow="Contact" title="Get in touch" />
          <div className="grid gap-4 sm:grid-cols-2">
            <ContactCard icon="mail" label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactCard icon="linkedin" label="LinkedIn" value={profile.linkedinLabel} href={profile.linkedin} />
            <ContactCard icon="github" label="GitHub" value="github.com/chernetsov" href={profile.github} />
            <ContactCard icon="file" label="CV" value="Misha Chernetsov, CV.pdf" href={profile.pdf} download />
          </div>
        </section>
      </div>
    </div>
  );
}
