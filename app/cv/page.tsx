type Entry = {
  title: string;
  meta: string;
  body: string[];
};

const experience: Entry[] = [
  {
    title: "Superhuman / Area Tech Lead",
    meta: "October 2025 - Present, Austin, remote",
    body: ["Building ubiquitous agentic AI for work and education."],
  },
  {
    title: "Grammarly / Area Tech Lead, Grammarly Platform",
    meta: "September 2022 - October 2025, Austin, remote",
    body: ["Led Grammarly's platform organization before the company rebranded to Superhuman."],
  },
  {
    title: "Grammarly / Engineering Manager, Grammarly for Developers",
    meta: "September 2020 - September 2022 (2 years 1 month), Austin, remote",
    body: [
      "With a PM partner led the team building Grammarly for Developers, Grammarly's new product and business line – from early prototypes, through public beta and GA launch in September 2022.",
    ],
  },
  {
    title: "Grammarly / Engineering Manager, Identity and Data Platform teams",
    meta: "September 2019 - September 2020 (1 year 1 month), San Francisco",
    body: [
      "Switched to EM role.",
      "In addition to Data Platform team took on bootstrapping charter and technical roadmap for newly formed Identity team. With the team built identity building blocks for Grammarly for Business (SSO, SAML, basic RBAC), and Account Security (pipelines for detecting and preventing credential stuffing attacks)",
    ],
  },
  {
    title: "Grammarly / Technical Lead and later TLM, Data Platform",
    meta: "July 2014 - August 2019 (5 years 2 months), San Francisco",
    body: [
      "Started and led to maturity the team to build Grammarly's in-house data analytics and data pipelines capability. Enabled democratized data access through custom SQL-based query language and powerful enrichment pipelines through Scala-based DSL for dimension builders.",
    ],
  },
  {
    title: "Amazon / Software Engineer, Kindle Community Workspace",
    meta: "October 2013 - June 2014 (9 months), Seattle",
    body: ["Building GoodReads integration with Kindle ecosystem."],
  },
  {
    title: "Pixonic / CTO",
    meta: "March 2011 - September 2013 (2 years 7 months), Moscow",
    body: [
      "Back in the time Pixonic was focusing on game publishing. Led the work on 2 core products: AppMetr – event based analytics service with focus on mobile and social games; PixAPI Container – client+server proxy API, generalizing social APIs of 18 social networks and payment systems, enabling to publish app in all of supported networks without changing code.",
    ],
  },
  {
    title: "Odnoklassniki.ru / Software Engineer",
    meta: "July 2010 - March 2011 (9 months), Moscow",
    body: ["Revamping Groups feature in second largest social network in CIS."],
  },
  {
    title: "Biletrix / Co-founder, CTO",
    meta: "January 2010 - March 2011 (1 year 3 months), Moscow",
    body: ["Striving to build the first platform for selling concerts/events tickets online for the local market."],
  },
  {
    title: "KinoKrug / Co-founder, CTO",
    meta: "September 2007 - March 2011 (3 years 7 months), Moscow",
    body: ["Built the leading work-focused social network and online tools for Russian media production market."],
  },
  {
    title: "Netcracker / Software Engineer, System Performance",
    meta: "June 2005 - May 2007 (2 years), Moscow",
    body: [
      "Started my career (initially part-time during my last years of college) on a team in large operations support systems (OSS) software company. Team focused on tuning large java codebase and complex Oracle database deployments to be performant and reliable.",
    ],
  },
];

function CVEntry({ entry }: { entry: Entry }) {
  return (
    <article className="cv-entry border-t border-line py-7">
      <h3 className="text-xl font-medium tracking-tight">{entry.title}</h3>
      <p className="mt-1 font-mono text-xs text-faint">{entry.meta}</p>
      {entry.body.map((paragraph) => (
        <p key={paragraph} className="mt-3 leading-relaxed text-muted">{paragraph}</p>
      ))}
    </article>
  );
}

export const metadata = { title: 'CV — Misha Chernetsov' };

export default function CVPage() {
  return (
    <div className="cv-page">
      <header className="mb-14">
        <h1 className="text-4xl font-medium tracking-[-0.055em] sm:text-5xl">
          Misha (Mikhail) Chernetsov<span className="text-accent">.</span>
        </h1>
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          <a href="mailto:chernetsov@gmail.com">chernetsov@gmail.com</a>
          <a href="tel:+12064848910">206-484-8910</a>
          <span>Austin, TX</span>
          <a href="https://www.linkedin.com/in/mchernetsov/">linkedin.com/in/mchernetsov</a>
        </p>
        <p className="mt-7 text-lg leading-relaxed tracking-tight text-muted sm:text-xl">
          I love cracking hard engineering problems, creating great products, and exploring new paradigms.
          I’m currently focused on agentic AI, with a background in data, developer platforms, and distributed systems.
        </p>
        <a
          href="/Misha Chernetsov, CV.pdf"
          download
          className="cv-download pill mt-6"
        >
          Download PDF <span aria-hidden="true">↓</span>
        </a>
      </header>

      <section className="mb-10">
        <h2 className="mb-6 print:mb-2">Experience</h2>
        {experience.map(entry => <CVEntry key={entry.title} entry={entry} />)}
      </section>

      <section>
        <h2 className="mb-6 print:mb-2">Education</h2>
        <CVEntry entry={{
          title: "Moscow Institute of Physics and Technology (State University) (MIPT) / Master and Bachelor, applied physics and mathematics",
          meta: "2002 - 2008",
          body: ["Top 2 Russian technical school"],
        }} />
      </section>
    </div>
  );
}
