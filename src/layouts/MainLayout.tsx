import type { ReactNode } from 'react';
import { Navbar } from '../components/Navbar';

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main" id="skip-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}
