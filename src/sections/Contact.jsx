import { useState } from "react";
import { profile } from "../data/content";
import {
  Check,
  GitHub,
  LinkedIn,
  Mail,
  MapPin,
  Phone,
  WhatsApp,
} from "../ui/icons";
import { Reveal, Section } from "../ui/primitives";

// Builds the subject/body the visitor's mail app is pre-filled with.
const buildEmail = ({ name, email, message }) => ({
  subject: `Portfolio enquiry from ${name}`,
  body: `${message}\n\n—\n${name}\n${email}`,
});

const gmailComposeUrl = ({ subject, body }) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}` +
  `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const mailtoUrl = ({ subject, body }) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// Phones and tablets: mailto opens the installed mail app (Gmail app if it's the default).
const isMobileDevice = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: WhatsApp,
    label: "WhatsApp",
    value: "Message me",
    href: profile.whatsapp,
  },
  {
    icon: LinkedIn,
    label: "LinkedIn",
    value: "in/thathsarahema",
    href: profile.linkedin,
  },
  {
    icon: GitHub,
    label: "GitHub",
    value: "dasunthathsaraqw",
    href: profile.github,
  },
];

const inputClass =
  "w-full rounded-lg border border-ink-600 bg-ink-850 px-4 py-3 text-[15px] text-fg placeholder:text-fg-subtle transition-colors focus:border-accent focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [opened, setOpened] = useState(null); // the email last handed to a mail app

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const mail = buildEmail(form);
    if (isMobileDevice()) {
      window.location.href = mailtoUrl(mail);
    } else {
      window.open(gmailComposeUrl(mail), "_blank", "noopener,noreferrer");
    }
    setOpened(mail);
  };

  return (
    <Section
      id="contact"
      index="10"
      eyebrow="Contact"
      title="Let's build something that runs in production."
      intro="Open to software engineering, technical leadership and freelance opportunities. The quickest way to reach me is email or WhatsApp."
      className="bg-ink-900/40"
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <ul className="space-y-2">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="group flex items-center gap-4 rounded-xl border border-transparent p-3 transition-colors hover:border-ink-700 hover:bg-ink-900"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-fg-muted transition-colors group-hover:text-accent">
                    <Icon width={19} height={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-fg-subtle">
                      {label}
                    </span>
                    <span className="block truncate text-[15px] text-fg">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 px-3 text-sm text-fg-subtle">
            <MapPin width={16} height={16} />
            Based in {profile.location}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-ink-700 bg-ink-900 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-fg-muted">Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  autoComplete="name"
                  className={inputClass}
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-fg-muted">Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  autoComplete="email"
                  className={inputClass}
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm text-fg-muted">Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                required
                rows={6}
                className={`${inputClass} resize-y`}
                placeholder="Tell me about the role or project…"
              />
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-soft sm:w-auto"
              >
                <Mail width={18} height={18} />
                Send message
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="mt-4 min-h-5 text-sm"
            >
              {opened && (
                <span className="text-fg-muted">
                  <span className="inline-flex items-center gap-2 text-emerald-300">
                    <Check width={16} height={16} /> Your email is ready — just
                    press Send in Gmail.
                  </span>{" "}
                  Not using Gmail?{" "}
                  <a
                    className="text-accent underline underline-offset-2"
                    href={mailtoUrl(opened)}
                  >
                    Open in your default mail app
                  </a>
                  .
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
