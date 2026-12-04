import { Icon } from '@/app/components/Icon';
import { education, experience, formatDuration, formatPeriod, profile } from '@/lib/cv';

export default function CVPage() {
  return (
    <div className="cv-page">
      <header className="cv-header flex flex-wrap items-end justify-between gap-5">
        <div className="min-w-0">
          <p className="mb-2 text-[13px] text-[var(--faint)] print:hidden">Curriculum Vitae</p>
          <h1 className="page-title">{profile.fullName}</h1>
          <ul className="cv-contacts mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[var(--muted)]">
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
        <a href={profile.pdf} download className="cv-download btn-dark">
          Download PDF
          <Icon name="download" size={16} />
        </a>
      </header>

      <section className="cv-summary card mt-8 p-5 sm:p-7">
        <p className="text-[17px] leading-relaxed text-[var(--muted)] sm:text-[18px]">
          Love cracking hard engineering problems, creating great products, and exploring new paradigms. Currently consumed by agentic AI 🤖,
          but with a background in data, developer platforms, and distributed systems.
        </p>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="section-title">Experience</h2>
          <span className="badge badge-lg print:hidden" title={`${experience.length} roles`}>
            {experience.length}
          </span>
        </div>
        <ol className="timeline flex flex-col gap-3">
          {experience.map((r, i) => {
            const duration = formatDuration(r.start, r.end);
            return (
              <li key={r.id} id={r.id} className="cv-item tl-item relative scroll-mt-6 pl-7 sm:pl-9">
                <span className={`tl-dot cv-dot ${i === 0 ? 'tl-dot-current' : ''}`} aria-hidden />
                <div className="cv-entry card p-4 sm:p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <h3 className="text-[17px] text-[var(--fg)]">
                      {r.company} <span className="text-[var(--faint)]">/</span> {r.role}
                    </h3>
                    <p className="cv-meta shrink-0 text-[13px] tabular-nums text-[var(--muted)] sm:pt-1 sm:text-right">
                      {formatPeriod(r.start, r.end)}
                      {duration && <span className="text-[var(--faint)]"> · {duration}</span>}
                      <span className="text-[var(--faint)]"> · {r.location}</span>
                    </p>
                  </div>
                  {r.body.map((paragraph, j) => (
                    <p key={j} className={`${j === 0 ? 'mt-3' : 'mt-1.5'} text-[15px] leading-relaxed text-[var(--muted)]`}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="section-title mb-6">Education</h2>
        <div className="cv-entry card flex gap-4 p-4 sm:p-5">
          <span className="icon-tile print:hidden">
            <Icon name="cap" size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <h3 className="text-[17px] text-[var(--fg)]">
                {education.school} <span className="text-[var(--faint)]">/</span> {education.degree}
              </h3>
              <p className="cv-meta shrink-0 text-[13px] tabular-nums text-[var(--muted)] sm:pt-1">{education.period}</p>
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{education.note}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
