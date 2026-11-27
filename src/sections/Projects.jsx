import { earlierProjects, featuredProject, professionalWork } from '../data/content';
import { ArrowUpRight, Folder, GitHub } from '../ui/icons';
import { Bullet, Card, Reveal, Section, Tag } from '../ui/primitives';

export default function Projects() {
  const p = featuredProject;
  return (
    <Section
      id="projects"
      index="07"
      eyebrow="Projects"
      title="Selected work and case studies."
    >
      {/* Featured case study */}
      <Reveal>
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-6 sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Featured · Full-stack monorepo</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-fg-muted">{p.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-fg px-4 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-white"
                >
                  <GitHub width={18} height={18} />
                  View repository
                </a>
                <a
                  href={p.materials}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink-600 px-4 py-3 text-sm font-medium text-fg transition-colors hover:border-fg-subtle"
                >
                  <Folder width={18} height={18} />
                  Demo, slides & ER diagram
                </a>
              </div>
            </div>
            <div className="border-t border-ink-700 bg-ink-850/70 p-6 sm:p-10 lg:border-l lg:border-t-0">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle">Engineering highlights</p>
              <ul className="mt-5 space-y-3.5">
                {p.highlights.map((h) => (
                  <Bullet key={h}>{h}</Bullet>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </Reveal>

      {/* Professional work */}
      <Reveal className="mt-6">
        <Card className="p-6 sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Professional</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg">{professionalWork.title}</h3>
            </div>
            <p className="text-xs text-fg-subtle">{professionalWork.note}</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {professionalWork.items.map((w) => (
              <div key={w.title} className="rounded-xl border border-ink-700 bg-ink-850 p-5">
                <h4 className="font-medium text-fg">{w.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{w.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>

      {/* Earlier work */}
      <Reveal className="mt-16">
        <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">Earlier &amp; academic projects</h3>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {earlierProjects.map((proj, i) => (
          <Reveal key={proj.title} delay={(i % 2) * 70}>
            <a
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-ink-700 bg-ink-900/70 p-6 transition-colors hover:border-ink-600"
            >
              <div className="flex items-start justify-between gap-4">
                <h4 className="font-semibold text-fg">{proj.title}</h4>
                <ArrowUpRight className="shrink-0 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" width={18} height={18} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{proj.text}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {proj.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
