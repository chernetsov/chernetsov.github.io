import Image from 'next/image';
import Link from 'next/link';
import { LineStudy } from './components/LineStudy';

const work = [
  { company: "Superhuman", role: "Area Tech Lead", location: "Austin", period: "Oct 2025 — Present", logo: "/superhuman.svg" },
  { company: "Grammarly", role: "Area Tech Lead", location: "SF Bay Area, Austin", period: "Jul 2014 — Oct 2025", logo: "/grammarly.svg" },
  { company: "Amazon", role: "Software Engineer", location: "Seattle", period: "Oct 2013 — Jun 2014", logo: "/amazon.svg" },
  { company: "Pixonic", role: "CTO", location: "Moscow, Russia", period: "Mar 2011 — Sep 2013" },
  { company: "Odnoklassniki.ru", role: "Software Engineer", location: "Moscow, Russia", period: "Jul 2010 — Mar 2011" },
  { company: "Biletrix", role: "Co-founder, CTO", location: "Moscow, Russia", period: "Jan 2010 — Mar 2011" },
  { company: "KinoKrug", role: "Co-founder, CTO", location: "Moscow, Russia", period: "Sep 2007 — Mar 2011" },
  { company: "Netcracker", role: "Software Engineer", location: "Moscow, Russia", period: "Jun 2005 — May 2007" },
];

const projects = [
  {
    title: "77 to Starbase",
    href: "https://chernetsov.github.io/77-to-starbase/",
    image: "/projects/77-to-starbase.jpg",
    description:
      "A site for a road trip with friends, driving a Cybertruck down US-77 from Austin to Starbase to watch a Starship launch. I built the cinematic intro in Three.js and gave the launch simulator a webcast-style display.",
    links: [
      { label: "Source", href: "https://github.com/chernetsov/77-to-starbase" },
    ],
  },
  {
    title: "GiftGrows",
    href: "https://giftgrows.com/",
    image: "/projects/giftgrows.jpg",
    description:
      "I built a page for Vera and Alisa so family could contribute to their Trump Accounts instead of buying toys. Now any parent can share a gift page with guides, a growth calculator, official and peer-to-peer giving options, and keepsake notes.",
    links: [
      { label: "Vera's page", href: "https://giftgrows.com/@vera" },
      { label: "Alisa's page", href: "https://giftgrows.com/@alisa" },
    ],
  },
];

const expertise = [
  ["Agentic AI", "Agent runtimes, RAG, memory and context, self-improving agents, and sandboxed code execution."],
  ["Developer platforms", "Scalable APIs, modular systems, and protocols that can evolve over time."],
  ["Data at scale", "Data pipelines and storage, Spark, Delta, and distributed logs."],
  ["Stream processing", "Real-time actor systems, Pekko, backpressure, fan-in and fan-out, throttling, and traffic spikes."],
];

function Job({ job }: { job: typeof work[number] }) {
  return (
    <li className="job">
      {job.logo ? (
        <Image src={job.logo} alt="" width={44} height={44} />
      ) : (
        <span className="grid size-11 place-items-center rounded-xl bg-surface text-xl" aria-hidden="true">{job.company[0]}</span>
      )}
      <div>
        <h3>{job.company}</h3>
        <p>{job.role}</p>
      </div>
      <div className="job-meta">
        <span>{job.period}</span>
        <p>{job.location}</p>
      </div>
    </li>
  );
}

function Contact() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href="mailto:chernetsov@gmail.com" className="pill">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7">
          <rect x="2" y="4.5" width="20" height="15" rx="3" />
          <path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6" />
        </svg>
        chernetsov@gmail.com
      </a>
      <a href="https://github.com/chernetsov" className="circle" aria-label="GitHub">
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.61c.58.11.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.78 2.71 1.27 3.37.97.1-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.12-3.07 0 0 .97-.31 3.19 1.19a11 11 0 0 1 5.8 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.45-2.72 5.43-5.3 5.72.42.36.79 1.06.79 2.14v3.19c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a href="https://www.linkedin.com/in/mchernetsov/" className="circle" aria-label="LinkedIn">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M4.3 9.3v10.4h3.2V9.3zm1.6-5.2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8m3.8 5.2v10.4h3.2v-5.2c0-3.4 3.8-3.4 3.8 0v5.2h3.2v-6.1c0-5.7-5.2-5.4-7.1-3V9.3z" />
        </svg>
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <div className="home">
      <header className="intro">
        <div>
          <div className="identity">
            <Image priority src="/profile.jpg" alt="" width={48} height={48} className="rounded-full" />
            Software engineer <span aria-hidden="true">/</span> <span className="text-muted">Austin, TX</span>
          </div>
          <h1>Misha<br />Chernetsov<span>.</span></h1>
          <p>
            I’m an Area Tech Lead at <strong>Superhuman</strong>, focused on agentic AI.
            My background is in data, developer platforms, and distributed systems.
          </p>
          <Contact />
        </div>
        <LineStudy />
      </header>

      <section id="work">
        <div className="section-heading">
          <h2>Work</h2>
          <Link href="/cv/">View full CV <span aria-hidden="true">↗</span></Link>
        </div>
        <div>
          <ul>{work.slice(0, 3).map(job => <Job key={job.company} job={job} />)}</ul>
          <details>
            <summary>
              <span className="more">Show earlier roles</span>
              <span className="less">Hide earlier roles</span>
            </summary>
            <ul>{work.slice(3).map(job => <Job key={job.company} job={job} />)}</ul>
          </details>
        </div>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2">
          {projects.map(project => (
            <article key={project.title} className="project">
              <a href={project.href}>
                <div className="overflow-hidden rounded-xl">
                  <Image src={project.image} alt="" width={1280} height={600} />
                </div>
                <h3>{project.title} <span aria-hidden="true">↗</span></h3>
              </a>
              <p>{project.description}</p>
              <div className="mt-4 flex gap-5 text-sm font-medium">
                {project.links.map(link => (
                  <a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="expertise">
        <h2>Expertise</h2>
        <div>
          <div className="grid gap-8 sm:grid-cols-2">
            {expertise.map(([title, description]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p className="mt-1.5">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-9 border-t border-line pt-7">
            I earned my M.S. in Computer Science at the Moscow Institute of Physics and Technology (MIPT).
          </p>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-line py-10 text-sm">
        <a href="mailto:chernetsov@gmail.com">chernetsov@gmail.com</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
