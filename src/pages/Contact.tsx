import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { resolveAsset } from '../utils/resolveAsset';

function formatHandle(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export default function Contact() {
  useDocumentMeta({
    title: pages.contact.meta.title,
    description: pages.contact.meta.description,
    path: '/contact',
  });

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <PageTransition>
      <div className="text-ink">
        {/* Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-16 md:py-24">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10">
            <Reveal immediate>
              <p className="framer-eyebrow">{pages.contact.header.eyebrow}</p>
              <h1 className="mt-4 font-serif text-[42px] font-normal leading-[1.06] tracking-[-0.02em] text-ink md:text-[52px] lg:text-[58px]">
                Let’s Connect.
              </h1>
              <p className="mt-5 max-w-[56ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {pages.contact.header.description}
              </p>

              <div className="mt-9">
                <a href={`mailto:${profile.email}`} className="titanium-btn-primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Direct Channels + Profile Picture Frame */}
        <section className="bg-weave-alt py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <p className="framer-eyebrow text-ink/70">Direct Channels</p>
              <h2 className="mt-2.5 font-serif text-[34px] font-normal leading-[1.12] tracking-[-0.02em] text-ink md:text-[40px]">
                Get in touch.
              </h2>
            </Reveal>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Profile Picture Card */}
              <Reveal delay={0.05} className="lg:col-span-4">
                <div className="mx-auto max-w-[300px] border border-hairline bg-white p-4 shadow-[0_2px_10px_rgba(32,39,51,0.03)] lg:mx-0 lg:max-w-none">
                  <div className="aspect-square w-full overflow-hidden border border-hairline bg-[#F4F5F3]">
                    {profile.photoUrl ? (
                      <img
                        src={resolveAsset(profile.photoUrl)}
                        alt={`${profile.name} portrait`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <span className="font-serif text-[40px] font-normal leading-none tracking-[-0.02em] text-accent">
                          S / S
                        </span>
                        <span className="mt-4 font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-muted">
                          Portrait Placeholder
                        </span>
                        <span className="mt-1.5 font-sans text-[11.5px] text-faint">
                          Add photo via profile.json
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <h3 className="font-serif text-[22px] font-normal leading-[1.2] text-ink">
                      {profile.name}
                    </h3>
                    <p className="mt-1 font-sans text-[12.5px] leading-[1.5] text-muted">
                      {profile.introLabel}
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Right Column: Hairline Direct Channel Rows */}
              <Reveal delay={0.1} className="lg:col-span-8">
                <div className="divide-y divide-hairline border-y border-hairline">
                  {/* Email */}
                  <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-start gap-4 sm:items-center">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center text-muted">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="framer-eyebrow text-[10px] text-muted">
                          {pages.contact.labels.email}
                        </p>
                        <div className="mt-1 flex items-center gap-2.5">
                          <a
                            href={`mailto:${profile.email}`}
                            className="break-all font-serif text-[23px] font-normal leading-[1.2] text-ink transition-colors hover:text-accent sm:text-[26px]"
                          >
                            {profile.email}
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label={copied ? 'Email copied' : 'Copy email address'}
                            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted transition-colors hover:bg-[#E9EFF8] hover:text-accent"
                          >
                            {copied ? (
                              <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                            ) : (
                              <Copy className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                        <p className="mt-1 font-sans text-[12.5px] text-muted">
                          Direct correspondence
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* GitHub */}
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-7 transition-colors"
                  >
                    <div className="flex min-w-0 items-start gap-4 sm:items-center">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-accent">
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="framer-eyebrow text-[10px] text-muted">
                          {pages.contact.labels.github}
                        </p>
                        <p className="mt-1 font-serif text-[23px] font-normal leading-[1.2] text-ink transition-colors group-hover:text-accent sm:text-[26px]">
                          GitHub profile
                        </p>
                        <p className="mt-1 break-all font-sans text-[12.5px] text-muted">
                          {formatHandle(profile.github)}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-7 transition-colors"
                  >
                    <div className="flex min-w-0 items-start gap-4 sm:items-center">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-accent">
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="framer-eyebrow text-[10px] text-muted">
                          {pages.contact.labels.linkedin}
                        </p>
                        <p className="mt-1 font-serif text-[23px] font-normal leading-[1.2] text-ink transition-colors group-hover:text-accent sm:text-[26px]">
                          LinkedIn profile
                        </p>
                        <p className="mt-1 font-sans text-[12.5px] text-muted">
                          Professional profile on LinkedIn
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Affiliation Section */}
            <Reveal delay={0.12}>
              <div className="mt-16 grid gap-6 border-t border-hairline pt-12 md:grid-cols-12 md:items-center md:gap-12">
                <div className="md:col-span-4">
                  <p className="framer-eyebrow text-[15px] font-semibold tracking-[0.12em] text-muted sm:text-[16px]">
                    Affiliation
                  </p>
                </div>
                <div className="md:col-span-8">
                  <p className="font-serif text-[26px] font-normal leading-[1.15] text-ink sm:text-[30px]">
                    {profile.affiliation}
                  </p>
                  <p className="mt-2 font-sans text-[14px] text-muted">
                    {profile.degree}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Quick Navigation Bar (Contact page only) */}
            <div className="mt-14 border-t border-hairline pt-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <Link to="/" className="inline-block">
                    <h3 className="font-serif text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-ink transition-colors hover:text-accent">
                      Suyash{' '}
                      <span className="font-cursive font-normal tracking-normal">
                        Srivastava
                      </span>
                    </h3>
                  </Link>
                  <p className="mt-1.5 font-sans text-[13px] text-muted">
                    {profile.introLabel}
                  </p>
                </div>

                <nav
                  aria-label="Contact page navigation"
                  className="flex flex-wrap items-center gap-x-6 gap-y-3"
                >
                  {[
                    { label: 'Home', path: '/' },
                    { label: 'About', path: '/about' },
                    { label: 'Research', path: '/research' },
                    { label: 'Projects', path: '/projects' },
                    { label: 'Experience', path: '/experience' },
                    { label: 'Credentials', path: '/credentials' },
                    { label: 'Contact', path: '/contact' },
                  ].map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="font-sans text-[12px] font-normal text-muted transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[12px] font-medium text-accent transition-colors hover:text-ink"
                  >
                    GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[12px] font-medium text-accent transition-colors hover:text-ink"
                  >
                    LinkedIn
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
