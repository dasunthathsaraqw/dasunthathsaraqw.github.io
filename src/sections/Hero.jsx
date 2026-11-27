import { certifications, profile, yearsOfExperience } from "../data/content";
import { ArrowUpRight, GitHub, LinkedIn, MapPin } from "../ui/icons";
import portrait from "../assets/portrait.jpg";

const stats = () => [
  { value: `${yearsOfExperience()}+`, label: "Years building software" },
  { value: "5+", label: "Production integrations" },
  { value: `${certifications.length}+ `, label: "Certifications" },
  { value: "3.6", label: "BSc GPA (SLIIT)" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div
        className="grid-backdrop pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-ink-700 bg-ink-900/80 py-1.5 pl-2.5 pr-3.5 text-xs text-fg-muted">
            <span
              className="status-dot h-2 w-2 rounded-full bg-emerald-400"
              aria-hidden="true"
            />
            Software Engineer at LessTaxi
          </div>

          <h1 className="text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-[4.25rem]">
            Software Engineer
            <br />
            <span className="text-fg-subtle">building </span>
            <span className="text-accent">beyond the code.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-soft"
            >
              Get in touch
              <ArrowUpRight width={18} height={18} />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink-600 px-5 py-3.5 text-sm font-medium text-fg transition-colors hover:border-fg-subtle"
            >
              View experience
            </a>
            <div className="mt-2 flex items-center justify-center gap-1 sm:mt-0 sm:ml-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-lg p-2.5 text-fg-subtle transition-colors hover:text-fg"
              >
                <GitHub />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg p-2.5 text-fg-subtle transition-colors hover:text-fg"
              >
                <LinkedIn />
              </a>
            </div>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[260px] sm:max-w-[320px] lg:order-2 lg:max-w-none">
          <div className="relative">
            <div
              className="absolute -inset-px rounded-[28px] bg-gradient-to-b from-accent/40 via-ink-700 to-ink-800"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[27px] bg-black">
              <img
                src={portrait}
                alt={`Portrait of ${profile.name}`}
                className="aspect-[4/4.4] w-full object-cover object-[50%_20%]"
                width="640"
                height="704"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-5 pt-16">
                <p className="text-sm font-semibold text-fg">{profile.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-fg-muted">
                  <MapPin width={14} height={14} />
                  {profile.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:mt-20 sm:px-8">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 gap-px md:grid-cols-4">
          {stats().map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse bg-ink-900 px-5 py-6 sm:px-7"
            >
              <dt className="mt-1.5 text-xs text-fg-subtle sm:text-[13px]">
                {s.label}
              </dt>
              <dd className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
