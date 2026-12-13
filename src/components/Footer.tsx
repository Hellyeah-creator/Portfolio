import { useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';

const FOOTER_SECTIONS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Research', id: 'research' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
] as const;

export function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const handleSectionClick = (id: string) => {
    if (pathname === '/') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${id}`);
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <footer className="border-t border-hairline bg-subtle">
      <div className="framer-container py-12">
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink">
              {profile.name}
            </h3>
            <p className="mt-1.5 font-sans text-[13px] text-muted">
              {profile.introLabel}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {FOOTER_SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className="cursor-pointer font-sans text-[13px] font-normal text-accent transition-colors hover:text-ink hover:underline hover:underline-offset-4"
              >
                {item.label}
              </button>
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
