export function ArrowRightIcon({ className = 'action-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = 'action-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <path d="M20 12H5m6-6-6 6 6 6" />
    </svg>
  );
}

export function CodeRepoIcon({ className = 'action-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16" />
    </svg>
  );
}

export function ExternalBoxIcon({ className = 'action-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <path d="M13 5h6v6M19 5l-8 8M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function DocumentIcon({ className = 'identity-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65" viewBox="0 0 24 24" width="18">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </svg>
  );
}

export function LargeDocumentIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="49" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 48 48" width="49">
      <path d="M11 5h17l9 9v29H11z" />
      <path d="M28 5v10h9M17 23h14M17 29h14M17 35h9" />
    </svg>
  );
}

export function GitHubIcon({ className = 'identity-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65" viewBox="0 0 24 24" width="18">
      <path d="M9 19c-4.3 1.3-4.3-2.1-6-2.6M15 22v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6.2a4.9 4.9 0 0 0-1.3-3.4 4.5 4.5 0 0 0-.1-3.4s-1-.3-3.5 1.3a13 13 0 0 0-6.4 0C6 3 5 3.3 5 3.3a4.5 4.5 0 0 0-.1 3.4 4.9 4.9 0 0 0-1.3 3.4c0 4.9 2.9 5.9 5.6 6.2a3 3 0 0 0-.8 2.3V22" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'identity-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65" viewBox="0 0 24 24" width="18">
      <rect height="18" rx="2" width="18" x="3" y="3" />
      <path d="M8 10v7m0-10h.01M12 17v-7m0 3a3 3 0 0 1 6 0v4" />
    </svg>
  );
}

export function MailIcon({ className = 'identity-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65" viewBox="0 0 24 24" width="18">
      <rect height="14" rx="2" width="18" x="3" y="5" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function PhoneIcon({ className = 'identity-icon' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65" viewBox="0 0 24 24" width="18">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.7 3a2 2 0 0 1-.57 2.11L8 10.09a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.57l3 .7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function CopyIcon() {
  return (
    <svg aria-hidden="true" fill="none" focusable="false" height="19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24" width="19">
      <rect height="12" rx="2" width="12" x="8" y="8" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg aria-hidden="true" fill="none" focusable="false" height="19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="19">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export function MapPinIcon() {
  return (
    <svg aria-hidden="true" fill="none" focusable="false" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg aria-hidden="true" className="menu-icon" fill="none" focusable="false" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24" width="16">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
