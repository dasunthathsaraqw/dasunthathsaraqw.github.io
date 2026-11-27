import { businessSystems, experience } from '../data/content';
import { Bullet, Card, Reveal, Section, Tag } from '../ui/primitives';

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="3+ years of shipping and running real software."
      intro="Intern to Software Engineer at LessTaxi, alongside freelance full-stack work since 2023 — with responsibility growing at every step."
    >
      <ol className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-ink-700 sm:before:left-[9px]">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.role + job.period} delay={i * 60} className="relative pl-8 sm:pl-12">
            <span
              className={`absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-2 sm:h-[19px] sm:w-[19px] ${
                job.current ? 'border-accent bg-accent/30' : 'border-ink-600 bg-ink-900'
              }`}
              aria-hidden="true"
            />
            <Card className="p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-fg sm:text-xl">{job.role}</h3>
                  <p className="mt-1 text-[15px] text-accent">{job.company}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-fg-subtle sm:pt-1.5">
                  {job.period}
                  {job.current && (
                    <span className="ml-2 rounded-full bg-emerald-400/10 px-2 py-0.5 text-emerald-300">Current</span>
                  )}
                </p>
              </div>
              {job.summary && <p className="mt-5 leading-relaxed text-fg">{job.summary}</p>}
              <ul className="mt-5 space-y-2.5">
                {job.points.map((p) => (
                  <Bullet key={p}>{p}</Bullet>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-16">
        <Card className="p-6 sm:p-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Business systems</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg">Software the business actually operates on</h3>
            <p className="mt-3 leading-relaxed text-fg-muted">
              At LessTaxi I build and maintain the systems behind travel, tour and transport operations — reducing manual
              work and giving management live visibility into the business.
            </p>
          </div>
          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {businessSystems.map((s) => (
              <li key={s} className="flex items-center gap-3 rounded-lg border border-ink-700 bg-ink-850 px-4 py-3 text-sm text-fg-muted">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </Section>
  );
}
