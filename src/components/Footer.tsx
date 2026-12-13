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
    <footer className="border-t border-hairline bg-subtle">
      <div className="framer-container py-12">
        <div className="flex flex-col gap-6">
          <div>
            <Link to="/" className="inline-block">
              <h3 className="font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink transition-colors hover:text-accent">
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
                className="font-sans text-[13px] font-normal text-accent transition-colors hover:text-ink hover:underline hover:underline-offset-4"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[13px] font-normal text-accent transition-colors hover:text-ink hover:underline hover:underline-offset-4"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[13px] font-normal text-accent transition-colors hover:text-ink hover:underline hover:underline-offset-4"
            >
              LinkedIn
            </a>
          </nav>

          <p className="border-t border-hairline pt-6 font-sans text-[12px] text-muted">
            © {year} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
