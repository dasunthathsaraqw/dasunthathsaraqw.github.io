import { about, profile } from '../data/content';
import { Card, Reveal, Section } from '../ui/primitives';

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="From writing features to owning the systems a business runs on."
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-fg-muted sm:text-[17px]">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <blockquote className="mt-8 border-l-2 border-accent pl-5 text-lg font-medium leading-snug text-fg sm:text-xl">
            “{profile.keyMessage}”
          </blockquote>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {about.strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <Card className="h-full p-6">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Career journey */}
      <Reveal className="mt-20">
        <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">The journey so far</h3>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-5">
          {about.journey.map((j, i) => (
            <li key={j.stage} className="relative bg-ink-900 p-6">
              <span className="font-mono text-xs text-accent">Stage {i + 1}</span>
              <p className="mt-3 font-semibold leading-snug text-fg">{j.stage}</p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{j.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
