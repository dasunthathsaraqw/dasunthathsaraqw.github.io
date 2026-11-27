import { expertise } from '../data/content';
import { Card, Reveal, Section, Tag } from '../ui/primitives';

const levelStyle = {
  Core: 'bg-accent/15 text-accent-soft border-accent/30',
  'Hands-on': 'bg-sky-400/10 text-sky-300 border-sky-400/25',
  'Working knowledge': 'bg-ink-800 text-fg-muted border-ink-600',
};

export default function Expertise() {
  return (
    <Section
      id="expertise"
      index="03"
      eyebrow="Technical expertise"
      title="Deep in the MERN ecosystem. Comfortable well beyond it."
      intro="Grouped by where I actually work day to day — with an honest level for each area rather than skill percentages."
    >
      <Reveal className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-fg-subtle">
        {Object.keys(levelStyle).map((l) => (
          <span key={l} className="inline-flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-sm border ${levelStyle[l]}`} aria-hidden="true" />
            {l}
          </span>
        ))}
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {expertise.map((group, i) => (
          <Reveal key={group.area} delay={(i % 3) * 70}>
            <Card className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-fg">{group.area}</h3>
                <span className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${levelStyle[group.level]}`}>
                  {group.level}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{group.description}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
