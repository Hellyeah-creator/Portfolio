import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { ThemeToggle } from './ThemeToggle';

const SECTION_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Research', id: 'research' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Credentials', id: 'credentials' },
  { label: 'Contact', id: 'contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  // Escape closes mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Track active section while scrolling on home page
  useEffect(() => {
    if (pathname !== '/') return;
    const ids = SECTION_LINKS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Scroll to hash when arriving at /#section
  useEffect(() => {
    if (pathname !== '/' || !hash) return;
    const targetId = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (pathname === '/') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(id);
        window.history.replaceState(null, '', `/#${id}`);
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="framer-container flex h-[76px] items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => {
            if (pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setActiveSection('home');
            }
          }}
          className="group flex flex-col leading-tight focus-visible:outline-accent"
        >
          <span className="font-sans text-[13px] font-bold tracking-[0.06em] uppercase text-ink transition-colors group-hover:text-accent">
            {profile.name}
          </span>
          <span className="mt-0.5 font-sans text-[11px] font-normal text-muted">
            Computer Science Undergraduate
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {SECTION_LINKS.map((item) => {
            const isActive =
              pathname === '/' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer py-1 font-sans text-[12px] tracking-[0.01em] transition-colors ${
                  isActive
                    ? 'font-semibold text-ink'
                    : 'font-normal text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-accent"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </button>
            );
          })}
          <div className="ml-1 border-l border-hairline pl-4">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 items-center gap-1.5 border border-hairline bg-surface px-3 font-sans text-[12px] font-medium text-ink transition-colors hover:border-strong"
          >
            <span>Menu</span>
            {mobileOpen ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-canvas md:hidden"
          >
            <div className="framer-container py-4">
              <ul className="flex flex-col divide-y divide-hairline">
                {SECTION_LINKS.map((item) => {
                  const isActive =
                    pathname === '/' && activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`flex w-full cursor-pointer items-center justify-between py-3 text-left font-sans text-[14px] transition-colors ${
                          isActive
                            ? 'font-semibold text-accent'
                            : 'font-normal text-ink hover:text-accent'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
