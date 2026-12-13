import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { resolveAsset } from '../utils/resolveAsset';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Research', path: '/research' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Credentials', path: '/credentials' },
  { label: 'Contact', path: '/contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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

  const isRouteActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-[#FAFAF8]/92 backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="framer-container flex h-[76px] items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-accent sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-strong bg-surface font-mono text-[11px] font-medium tracking-[0.04em] text-accent transition-colors group-hover:border-accent"
          >
            SS
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-sans text-[12px] font-semibold tracking-[0.05em] uppercase text-ink transition-colors group-hover:text-accent sm:text-[13px]">
              {profile.name}
            </span>
            <span className="mt-0.5 truncate font-mono text-[9.5px] tracking-[0.05em] uppercase text-faint sm:text-[10px]">
              CS Undergraduate · VIT Chennai
            </span>
          </span>
        </Link>

        {/* Desktop Navigation + VIT Chennai Logo */}
        <div className="hidden items-center gap-6 md:flex lg:gap-7">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-5 lg:gap-6"
          >
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={`relative py-1.5 font-sans text-[12px] tracking-[0.01em] transition-colors ${
                    active
                      ? 'font-medium text-ink'
                      : 'font-normal text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-0 -bottom-[1px] left-0 h-[1.5px] bg-accent"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <Link
            to="/"
            aria-label="VIT Chennai — Go to homepage"
            className="ml-2 flex shrink-0 items-center pl-4 opacity-90 transition-all duration-200 hover:scale-[1.03] hover:opacity-100 focus-visible:outline-accent lg:ml-3 lg:pl-5"
          >
            <img
              src={resolveAsset('/vit-chennai-logo.jpg')}
              alt="VIT Chennai"
              className="h-auto w-[112px] object-contain mix-blend-multiply lg:w-[122px]"
            />
          </Link>
        </div>

        {/* Mobile Controls + VIT Chennai Logo */}
        <div className="flex shrink-0 items-center gap-2.5 md:hidden">
          <Link
            to="/"
            aria-label="VIT Chennai — Go to homepage"
            className="flex shrink-0 items-center opacity-90 transition-all duration-200 hover:scale-[1.03] hover:opacity-100"
          >
            <img
              src={resolveAsset('/vit-chennai-logo.jpg')}
              alt="VIT Chennai"
              className="h-auto w-[78px] object-contain mix-blend-multiply sm:w-[92px]"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 items-center gap-1.5 border border-strong bg-surface px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink transition-colors hover:border-accent"
          >
            <span>Menu</span>
            {mobileOpen ? (
              <X className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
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
            className="overflow-hidden border-t border-hairline bg-[#FFFFFF]/96 backdrop-blur-md md:hidden"
          >
            <div className="framer-container py-4">
              <ul className="flex flex-col divide-y divide-hairline">
                {NAV_LINKS.map((item) => {
                  const active = isRouteActive(item.path);
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        className={`flex w-full items-center justify-between py-3 font-sans text-[14px] transition-colors ${
                          active
                            ? 'font-medium text-accent'
                            : 'font-normal text-secondary hover:text-ink'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                        )}
                      </NavLink>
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
