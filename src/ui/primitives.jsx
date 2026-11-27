import { useEffect, useRef, useState } from 'react';

// Fades children in the first time they scroll into view.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-3xl sm:mb-16">
          <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span className="text-fg-subtle">{index}</span>
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
            {title}
          </h2>
          {intro && <p className="mt-5 text-base leading-relaxed text-fg-muted sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Tag({ children, tone = 'default' }) {
  const tones = {
    default: 'border-ink-600 bg-ink-800/60 text-fg-muted',
    accent: 'border-accent/30 bg-accent/10 text-accent-soft',
  };
  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] leading-none ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`rounded-2xl border border-ink-700 bg-ink-900/70 transition-colors duration-300 hover:border-ink-600 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Bullet({ children }) {
  return (
    <li className="flex gap-3 text-sm leading-relaxed text-fg-muted sm:text-[15px]">
      <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}
