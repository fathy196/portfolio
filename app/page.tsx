import ContactForm from "@/components/ContactForm";
import Showcase, { type ShowcaseEntry } from "@/components/Showcase";
import { asset, courses, education, experience, fmtMonth, projects, showcase, site, skills } from "@/lib/data";

const entries: ShowcaseEntry[] = showcase.flatMap((s) => {
  const p = projects.find((x) => x.slug === s.slug);
  if (!p?.liveUrl) return [];
  return [
    {
      slug: s.slug,
      name: p.name,
      short: s.short,
      embed: s.embed,
      url: p.liveUrl,
      role: `${p.role}, ${p.company}, ${p.period}`,
      points: s.points,
      stack: p.stack,
      photo:
        s.embed === "photo"
          ? { desktop: asset(`/shots/${s.slug}-desktop.jpg`), phone: asset(`/shots/${s.slug}-phone.jpg`) }
          : undefined,
    },
  ];
});

export default function Home() {
  return (
    <>
      <div className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <h1 id="hero-title">I build the backend that books, prices, pays and ships.</h1>
            <p className="lead">
              I&apos;m Fathy, a backend developer in Egypt with 2+ years of Laravel in production. Most of what I build
              runs real businesses in Saudi Arabia, in Arabic and English.
            </p>
            <div className="ctas">
              <a className="btn solid" href="#projects">
                Try my projects
              </a>
              <a className="btn" href={`mailto:${site.email}`}>
                Email me
              </a>
            </div>
          </div>
          <aside className="now" aria-label="Current status">
            <h2>Right now</h2>
            <dl>
              <div>
                <dt>Working at</dt>
                <dd>
                  {experience[0].title}, {experience[0].company}
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{site.location}, working remotely with Gulf teams</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd className="live">Open to new roles and freelance work</dd>
              </div>
            </dl>
          </aside>
        </section>
        <p className="quick">
          Live work:
          {entries.map((e) => (
            <a key={e.slug} href={`#project-${e.slug}`}>
              {e.name}
            </a>
          ))}
        </p>
      </div>

      <section className="stage" id="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <div className="stage-head">
            <h2 id="projects-title">Try the projects yourself</h2>
            <p>
              These are the real sites. Pick one, click the screen, then scroll and use it like a visitor would. Switch
              to Phone to see the mobile version.
            </p>
          </div>
          <Showcase items={entries} />
        </div>
      </section>

      <div className="wrap">
        <section className="block" id="experience" aria-labelledby="experience-title">
          <div className="sh">
            <h2 id="experience-title">Experience</h2>
            <p>Two companies and freelance work, mostly backends for Saudi startups.</p>
          </div>
          <div className="jobs">
            {experience.map((job) => (
              <article className="job" key={job.company + job.start}>
                <p className="when">
                  <time dateTime={job.start}>{fmtMonth(job.start)}</time> –{" "}
                  {job.end ? <time dateTime={job.end}>{fmtMonth(job.end)}</time> : "now"}
                </p>
                <div>
                  <h3>{job.title}</h3>
                  <p className="co">
                    {job.company}, {job.location}
                  </p>
                  <ul>
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="skills" aria-labelledby="skills-title">
          <div className="sh">
            <h2 id="skills-title">Skills</h2>
            <p>What I use day to day, and what I&apos;ve shipped to production.</p>
          </div>
          <div className="skills">
            {skills.map((g) => (
              <div className="skill" key={g.group}>
                <h3>{g.group}</h3>
                <p>{g.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="block" id="education" aria-labelledby="education-title">
          <div className="sh">
            <h2 id="education-title">Education</h2>
            <p>A computer science degree, and the courses that got me into backend work.</p>
          </div>
          <ul className="courses">
            <li>
              <strong>{education.degree}</strong>
              <span>
                {education.school}, {education.period}. {education.note.replace(" · ", ". ")}
              </span>
            </li>
            {courses.map((c) => (
              <li key={c.name}>
                <strong>{c.name}</strong>
                <span>
                  {c.org}
                  {c.period && `, ${c.period}`}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Got a backend to build?</h2>
            <p>Tell me what you&apos;re working on. I usually reply within a day.</p>
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <dl>
              <dt>Phone</dt>
              <dd>{site.phone}</dd>
              <dt>GitHub</dt>
              <dd>
                <a href={site.github}>{site.github.replace("https://github.com/", "")}</a>
              </dd>
              <dt>LinkedIn</dt>
              <dd>
                <a href={site.linkedin}>{site.name}</a>
              </dd>
            </dl>
          </div>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
