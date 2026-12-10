import {
  credentials,
  experience,
  impact,
  languages,
  profile,
  projects,
  recognitions,
  sections,
  skills,
} from "@/content/portfolio";

// Phase 1 skeleton: semantic structure and real content only.
// Layout, navigation dock and visual design arrive in Phases 2 and 3.
export default function Home() {
  return (
    <>
      <nav aria-label="Sections" className="px-6 py-4">
        <ul className="flex flex-wrap gap-4 text-sm text-muted">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="hover:text-foreground">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-3xl space-y-20 px-6 pb-24">
        <section id="home" aria-labelledby="home-title" className="pt-16">
          <h1 id="home-title" className="text-4xl font-bold">
            {profile.shortName}
          </h1>
          <p className="mt-2 text-xl text-accent">{profile.title}</p>
          <p className="mt-1 text-muted">{profile.tagline}</p>
          <p className="mt-6 leading-relaxed">{profile.summary}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {impact.map((stat) => (
              <li key={stat.label}>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-sm text-muted">{stat.label}</p>
              </li>
            ))}
          </ul>
          {recognitions.map((r) => (
            <p key={r.title} className="mt-6 text-sm">
              Recognition: {r.title} {r.year} · {r.issuer}
            </p>
          ))}
        </section>

        <section id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title" className="text-2xl font-bold">Experience</h2>
          <ol className="mt-6 space-y-8">
            {experience.map((job) => (
              <li key={job.company}>
                <h3 className="font-semibold">
                  {job.role} · {job.company}
                </h3>
                <p className="text-sm text-muted">
                  {job.start} – {job.end}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="mt-2 text-sm text-muted">{job.stack.join(" · ")}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title" className="text-2xl font-bold">Projects</h2>
          <ul className="mt-6 space-y-8">
            {projects.map((p) => (
              <li key={p.name}>
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1">{p.summary}</p>
                <p className="mt-2 text-sm text-muted">{p.stack.join(" · ")}</p>
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-accent underline">
                    {l.label}
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title" className="text-2xl font-bold">Skills</h2>
          <dl className="mt-6 space-y-4">
            {skills.map((g) => (
              <div key={g.group}>
                <dt className="font-semibold">{g.group}</dt>
                <dd className="text-muted">{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" aria-labelledby="education-title">
          <h2 id="education-title" className="text-2xl font-bold">Education, Certifications &amp; Teaching</h2>
          <ul className="mt-6 space-y-4">
            {credentials.map((c) => (
              <li key={c.title}>
                <p className="text-xs uppercase tracking-wide text-accent">{c.kind}</p>
                <p className="font-semibold">{c.title}</p>
                <p className="text-sm text-muted">
                  {c.issuer} · {c.period}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">Languages: {languages.join(", ")}</p>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="text-2xl font-bold">Contact</h2>
          <ul className="mt-6 space-y-2">
            <li>
              <a href={`mailto:${profile.email}`} className="text-accent underline">{profile.email}</a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="underline">LinkedIn</a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">Based in {profile.location}</p>
        </section>
      </main>
    </>
  );
}
