import type { ReactNode } from 'react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { BubbleGravityCanvas } from '../components/BubbleGravityCanvas';
import { CursorSpotlight } from '../components/CursorSpotlight';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ScrollProgressBar } from '../components/ScrollProgressBar';

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col text-ink">
      <ScrollProgressBar />
      <AmbientBackdrop />
      <BubbleGravityCanvas />
      <CursorSpotlight />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1 overflow-x-clip">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
