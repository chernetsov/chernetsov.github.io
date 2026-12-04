import { Icon } from '@/app/components/Icon';
import { Avatar } from '@/app/components/site/Avatar';
import { CVIndex } from '@/app/components/site/CVIndex';
import { education, experience, formatDuration, formatPeriod, profile } from '@/lib/cv';

export default function CVPage() {
  return (
    <div className="cv-page">
      <header className="cv-header card flex flex-col gap-6 p-6 sm:p-9 md:flex-row md:items-end md:justify-between">
        <div className="flex min-w-0 flex-col items-start gap-5 sm:flex-row sm:items-center">
          <Avatar size={84} />
          <div className="min-w-0">
            <p className="eyebrow mb-1.5 print:hidden">Curriculum Vitae</p>
            <h1 className="page-title">{profile.fullName}</h1>
            <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px] text-[var(--muted)]">
              <li className="flex items-center gap-1.5">
                <Icon name="mail" size={15} className="text-[var(--faint)] print:hidden" />
                <a href={`mailto:${profile.email}`} className="hover:text-[var(--fg)]">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <Icon name="phone" size={15} className="text-[var(--faint)] print:hidden" />
                {profile.phone}
              </li>
              <li className="flex items-center gap-1.5">
                <Icon name="pin" size={15} className="text-[var(--faint)] print:hidden" />
                {profile.location}
              </li>
              <li className="flex items-center gap-1.5">
                <Icon name="linkedin" size={15} className="text-[var(--faint)] print:hidden" />
                <a href={profile.linkedin} className="text-[var(--fg)] hover:underline hover:underline-offset-4">
                  {profile.linkedinLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <a href={profile.pdf} download className="cv-download btn-dark self-start md:self-auto">
          Download PDF
          <Icon name="download" size={16} />
        </a>
      </header>

      <div className="cv-layout mt-10 grid items-start gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        <CVIndex />

        <div className="min-w-0">
          <section className="cv-summary">
            <p className="max-w-[46rem] text-[18px] leading-relaxed text-[var(--muted)] sm:text-[19px]">
              Love cracking hard engineering problems, creating great products, and exploring new paradigms. Currently consumed by agentic AI 🤖,
              but with a background in data, developer platforms, and distributed systems.
            </p>
          </section>

          <section className="mt-14">
            <h2 className="section-title mb-7">Experience</h2>
            <ol className="timeline flex flex-col gap-4">
              {experience.map((r, i) => {
                const duration = formatDuration(r.start, r.end);
                return (
                  <li key={r.id} id={r.id} className="tl-item relative pl-8 sm:pl-10">
                    <span className={`tl-dot ${i === 0 ? 'tl-dot-current' : ''}`} aria-hidden />
                    <div className="cv-entry card p-5 sm:p-6">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                        <h3 className="text-[18px] text-[var(--fg)]">
                          {r.company} <span className="text-[var(--faint)]">/</span> {r.role}
                        </h3>
                        <p className="shrink-0 text-[13.5px] tabular-nums text-[var(--muted)] sm:pt-1 sm:text-right">
                          {formatPeriod(r.start, r.end)}
                          {duration && <span className="text-[var(--faint)]"> · {duration}</span>}
                          <span className="block text-[var(--faint)] sm:mt-0.5">{r.location}</span>
                        </p>
                      </div>
                      {r.body.map((paragraph, j) => (
                        <p key={j} className={`${j === 0 ? 'mt-3' : 'mt-2'} max-w-[46rem] text-[15.5px] leading-relaxed text-[var(--muted)]`}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section id="education" className="mt-14">
            <h2 className="section-title mb-7">Education</h2>
            <div className="cv-entry card flex gap-5 p-5 sm:p-6">
              <span className="icon-tile print:hidden">
                <Icon name="cap" size={19} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <h3 className="text-[18px] text-[var(--fg)]">
                    {education.school} <span className="text-[var(--faint)]">/</span> {education.degree}
                  </h3>
                  <p className="shrink-0 text-[13.5px] tabular-nums text-[var(--muted)] sm:pt-1">{education.period}</p>
                </div>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[var(--muted)]">{education.note}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
