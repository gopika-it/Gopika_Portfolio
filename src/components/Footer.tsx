import { Link } from 'react-router-dom';
import { Code2, Github, Linkedin, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FOOTER_NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="on-burgundy bg-burgundy text-cream">
      <div className="mx-auto max-w-[1380px] px-5 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-20">
        {/* Top signature band inspired by the reference image CONTACTS section */}
        <div className="grid gap-12 border-b border-cream/20 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-cream-muted">
              Gopika S · Edition 2026
            </p>
            <h2 className="font-display text-[clamp(3rem,7.5vw,5.75rem)] font-medium uppercase leading-[0.94] tracking-[0.02em] text-cream">
              Contacts
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream-muted sm:text-base">
              Open to software engineering internships, collaborative student builds, and
              thoughtful conversations about full-stack and AI-assisted development.
            </p>
          </div>

          <div className="space-y-3.5 lg:col-span-5 lg:justify-self-end">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-sm text-cream transition-opacity hover:opacity-85 sm:text-base"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                <Mail className="h-4 w-4" />
              </span>
              <span className="break-all font-medium">{PROFILE.email}</span>
              <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-sm text-cream transition-opacity hover:opacity-85 sm:text-base"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                <Github className="h-4 w-4" />
              </span>
              <span>github.com/gopika-it</span>
              <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-sm text-cream transition-opacity hover:opacity-85 sm:text-base"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                <Linkedin className="h-4 w-4" />
              </span>
              <span>linkedin.com/in/gopika-sasi-kumar</span>
              <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-sm text-cream transition-opacity hover:opacity-85 sm:text-base"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                <Code2 className="h-4 w-4" />
              </span>
              <span>leetcode.com/u/Gopika_IT</span>
              <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="flex items-center gap-3.5 pt-1 text-sm text-cream-muted">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/35 text-cream">
                <MapPin className="h-4 w-4" />
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>

        {/* Bottom navigation row */}
        <div className="flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted transition-colors hover:text-cream"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted">
            © 2026 {PROFILE.name} · Built with React &amp; TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
