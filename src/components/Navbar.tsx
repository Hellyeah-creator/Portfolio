import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getVisibleNavItems } from '../data/navigation';
import { profile } from '../data/profile';
import { MenuIcon } from './Icons';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const navItems = getVisibleNavItems();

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
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const onChange = () => setMobileOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const primaryItems = navItems.slice(0, 4);
  const secondaryItems = navItems.slice(4);

  const renderLink = (item: (typeof navItems)[number]) => {
    const isProjectsSubroute =
      item.path === '/projects' && pathname.startsWith('/projects/');

    return (
      <NavLink
        key={item.path}
        to={item.path}
        end={item.path === '/'}
        aria-current={isProjectsSubroute ? 'page' : undefined}
      >
        {({ isActive }) => (
          <span
            className="nav-label"
            data-active={isActive || isProjectsSubroute ? 'true' : undefined}
          >
            {item.label}
          </span>
        )}
      </NavLink>
    );
  };

  return (
    <header ref={headerRef} className="site-header">
      <div className="shell">
        <Link to="/" aria-label={`${profile.name}, home`} className="brand">
          <span className="masthead-name">{profile.name}</span>
        </Link>

        <nav
          id="nav"
          aria-label="Primary navigation"
          className={`site-nav${mobileOpen ? ' open' : ''}`}
        >
          <div className="nav-primary-row">{primaryItems.map(renderLink)}</div>
          {secondaryItems.length > 0 && (
            <div className="nav-secondary-row">{secondaryItems.map(renderLink)}</div>
          )}
        </nav>

        <div className="controls">
          <button
            type="button"
            id="menu"
            className="menu"
            aria-controls="nav"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
