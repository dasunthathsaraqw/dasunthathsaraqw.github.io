import { operations } from '../data/content';
import { Bullet, Reveal, Section } from '../ui/primitives';

export default function Operations() {
  return (
    <Section
      id="operations"
      index="06"
      eyebrow="Infrastructure & operations"
      title="I don't hand code over a wall. I deploy it and keep it running."
      intro="Deployment and production operations are responsibilities I carry, not technologies I've only studied."
      className="bg-ink-900/40"
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-4">
        {operations.map((op, i) => (
          <Reveal key={op.title} delay={i * 60} className="bg-ink-900 p-6 sm:p-7">
            <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-lg font-semibold text-fg">{op.title}</h3>
            <ul className="mt-5 space-y-3">
              {op.points.map((p) => (
                <Bullet key={p}>{p}</Bullet>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
