import { integrations } from '../data/content';
import { Reveal, Section } from '../ui/primitives';
import { Chat, CreditCard, MapPin, Sparkle } from '../ui/icons';

const iconFor = {
  PayHere: CreditCard,
  'Freshchat API': Chat,
  'Google Maps API': MapPin,
  'Google Gemini API': Sparkle,
};

export default function Integrations() {
  const [featured, ...rest] = [
    integrations.find((i) => i.highlight),
    ...integrations.filter((i) => !i.highlight),
  ];

  return (
    <Section
      id="integrations"
      index="04"
      eyebrow="Integrations & connected systems"
      title="Connecting business software to payments, banks, maps and AI."
      intro="Real integrations running in production — where getting it wrong means failed payments or lost customer messages, not a broken demo."
      className="bg-ink-900/40"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Featured: bank QR integration */}
        <Reveal className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
          <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-b from-accent/[0.08] to-ink-900 p-7 sm:p-8">
            <QrMotif />
            <p className="relative font-mono text-xs uppercase tracking-[0.18em] text-accent">{featured.category}</p>
            <h3 className="relative mt-3 text-2xl font-semibold tracking-tight text-fg">{featured.name}</h3>
            <p className="relative mt-4 leading-relaxed text-fg-muted">{featured.text}</p>
            <div className="relative mt-auto pt-8">
              <FlowStep label="Transaction created in the business system" />
              <FlowStep label="Dynamic QR generated for that transaction" />
              <FlowStep label="Customer scans and pays" />
              <FlowStep label="Payment tied back to the business workflow" last />
            </div>
          </article>
        </Reveal>

        {rest.map((item, i) => (
          <Reveal key={item.name} delay={(i % 2) * 70}>
            <article className="group flex h-full flex-col rounded-2xl border border-ink-700 bg-ink-900/80 p-6 transition-colors hover:border-ink-600 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-accent">
                  {(() => {
                    const Icon = iconFor[item.name] ?? Sparkle;
                    return <Icon width={19} height={19} />;
                  })()}
                </span>
                <div>
                  <h3 className="font-semibold text-fg">{item.name}</h3>
                  <p className="font-mono text-[11px] text-fg-subtle">{item.category}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FlowStep({ label, last }) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className="mt-1 h-2.5 w-2.5 rounded-full border border-accent bg-ink-900" />
        {!last && <span className="w-px flex-1 bg-accent/30" />}
      </div>
      <p className={`text-sm text-fg ${last ? '' : 'pb-4'}`}>{label}</p>
    </div>
  );
}

// Decorative QR-like pattern; purely visual.
function QrMotif() {
  const cells = [
    1,1,1,0,1,0,1,
    1,0,1,0,0,1,1,
    1,1,1,0,1,1,0,
    0,0,0,1,0,1,1,
    1,0,1,1,1,0,1,
    0,1,0,0,1,1,0,
    1,1,0,1,0,1,1,
  ];
  return (
    <div className="pointer-events-none absolute -right-4 -top-4 grid grid-cols-7 gap-1 opacity-[0.12]" aria-hidden="true">
      {cells.map((c, i) => (
        <span key={i} className={`h-4 w-4 rounded-[3px] ${c ? 'bg-accent' : ''}`} />
      ))}
    </div>
  );
}
