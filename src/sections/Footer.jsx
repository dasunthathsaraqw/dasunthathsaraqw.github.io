import { profile } from '../data/content';
import { GitHub, LinkedIn, Mail } from '../ui/icons';
import Logo from '../ui/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-ink-700">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-10 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Logo size={36} />
          <div>
            <p className="text-sm font-medium text-fg">{profile.name}</p>
            <p className="mt-1 text-xs text-fg-subtle">{profile.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {[
            { href: profile.github, label: 'GitHub', Icon: GitHub },
            { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedIn },
            { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="rounded-lg p-2.5 text-fg-subtle transition-colors hover:text-fg"
            >
              <Icon width={18} height={18} />
            </a>
          ))}
        </div>
        <p className="text-xs text-fg-subtle">© {new Date().getFullYear()} {profile.shortName}</p>
      </div>
    </footer>
  );
}
