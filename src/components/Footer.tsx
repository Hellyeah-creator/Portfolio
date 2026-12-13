import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-weave-alt border-t border-hairline">
      <div className="framer-container py-6">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-faint">
          <p>© {year} {profile.name}</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
