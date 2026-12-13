import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

const FOOTER_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Research', path: '/research' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Credentials', path: '/credentials' },
  { label: 'Contact', path: '/contact' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-weave-alt border-t border-hairline">
      <div className="framer-container py-12">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Link to="/" className="inline-block">
                <h3 className="font-serif text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink transition-colors hover:text-accent">
                  {profile.name}
                </h3>
              </Link>
              <p className="mt-1.5 font-sans text-[13px] text-muted">
                {profile.introLabel}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="font-sans text-[12px] font-normal text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
              <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[12px] font-medium text-accent transition-colors hover:text-ink"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[12px] font-medium text-accent transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 font-mono text-[11px] text-faint">
            <p>© {year} {profile.name}</p>
            <p>12.8406° N, 80.1534° E · Chennai, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
