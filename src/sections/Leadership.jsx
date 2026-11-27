import { careerDirection, leadership } from '../data/content';
import { Card, Reveal, Section } from '../ui/primitives';

export default function Leadership() {
  return (
    <Section
      id="leadership"
      index="08"
      eyebrow="Leadership & delivery"
      title="Leading the team that builds and runs the systems."
      intro={leadership.intro}
      className="bg-ink-900/40"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {leadership.pillars.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 70}>
            <Card className="h-full p-6 sm:p-7">
              <h3 className="font-semibold text-fg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.text}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 rounded-2xl border border-ink-700 p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Where I'm heading</p>
            <p className="mt-2 leading-relaxed text-fg-muted">
              Growing into technical leadership and management — without giving up hands-on engineering.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {careerDirection.map((c) => (
              <li key={c} className="rounded-full border border-ink-600 bg-ink-850 px-3.5 py-1.5 text-xs text-fg-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
