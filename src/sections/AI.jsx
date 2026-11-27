import { ai } from '../data/content';
import { Card, Reveal, Section } from '../ui/primitives';

export default function AI() {
  const cs = ai.caseStudy;
  const rows = [
    ['Problem', cs.problem],
    ['Approach', cs.approach],
    ['Users', cs.users],
    ['Purpose', cs.purpose],
  ];

  return (
    <Section
      id="ai"
      index="05"
      eyebrow="AI & innovation"
      title="Applying AI to business problems, not just chat boxes."
    >
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Card className="h-full p-6 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Case study · {cs.context}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{cs.title}</h3>
            <dl className="mt-8 divide-y divide-ink-700 border-y border-ink-700">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[110px_1fr] sm:gap-6">
                  <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle sm:pt-1">{k}</dt>
                  <dd className="leading-relaxed text-fg-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>

        <div className="grid gap-4">
          {ai.areas.map((a, i) => (
            <Reveal key={a.title} delay={i * 70}>
              <Card className="h-full p-6">
                <h3 className="font-semibold text-fg">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
