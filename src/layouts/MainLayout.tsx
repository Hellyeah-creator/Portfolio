import type { ReactNode } from 'react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col text-ink">
      <Navbar />
      <main id="main-content" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <Footer />
    </div>
  );
}
