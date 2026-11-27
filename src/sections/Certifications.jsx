import { certifications, education, profile } from '../data/content';
import { ArrowUpRight, Award, Cap } from '../ui/icons';
import { Card, Reveal, Section } from '../ui/primitives';

export default function Certifications() {
  const featured = certifications.find((c) => c.featured);
  const rest = certifications.filter((c) => !c.featured);

  return (
    <Section
      id="certifications"
      index="09"
      eyebrow="Certifications & education"
      title="Certifications and education."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <Card className="relative h-full overflow-hidden border-accent/30 p-6 sm:p-8">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
            <div className="relative flex items-center gap-3 text-accent">
              <Award />
              <span className="font-mono text-xs uppercase tracking-[0.18em]">{featured.issuer} certified</span>
            </div>
            <h3 className="relative mt-4 text-2xl font-semibold tracking-tight text-fg">{featured.name}</h3>
            <dl className="relative mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-fg-subtle">Issued</dt>
                <dd className="mt-1 text-fg">{featured.date}</dd>
              </div>
              <div>
                <dt className="text-fg-subtle">Credential ID</dt>
                <dd className="mt-1 break-all font-mono text-fg">{featured.credentialId}</dd>
              </div>
            </dl>
          </Card>
        </Reveal>

        <Reveal delay={70}>
          <Card className="h-full p-6 sm:p-8">
            <div className="flex items-center gap-3 text-accent">
              <Cap />
              <span className="font-mono text-xs uppercase tracking-[0.18em]">Education</span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-fg">{education.degree}</h3>
            <p className="mt-2 text-fg-muted">{education.school}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-fg-subtle">GPA</dt>
                <dd className="mt-1 text-fg">{education.gpa}</dd>
              </div>
              <div>
                <dt className="text-fg-subtle">Location</dt>
                <dd className="mt-1 text-fg">{education.location}</dd>
              </div>
            </dl>
          </Card>
        </Reveal>
      </div>

      <Reveal className="mt-4">
        <Card className="overflow-hidden">
          <ul className="divide-y divide-ink-700">
            {rest.map((c) => (
              <li key={c.name} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8">
                <div className="min-w-0">
                  <p className="font-medium text-fg">{c.name}</p>
                  <p className="mt-0.5 text-xs text-fg-subtle">{c.skills.join(' · ')}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-fg-subtle">
                  {c.issuer} · {c.date}
                </p>
              </li>
            ))}
          </ul>
          <a
            href={`${profile.linkedin}/details/certifications/`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-t border-ink-700 bg-ink-850 px-6 py-4 text-sm text-fg-muted transition-colors hover:text-accent"
          >
            Verify credentials on LinkedIn
            <ArrowUpRight width={16} height={16} />
          </a>
        </Card>
      </Reveal>
    </Section>
  );
}
