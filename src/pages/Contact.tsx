import { ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function formatHandle(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export default function Contact() {
  useDocumentMeta({
    title: pages.contact.meta.title,
    description: pages.contact.meta.description,
    path: '/contact',
  });

  return (
    <PageTransition>
      <div className="bg-canvas text-ink">
        {/* Header */}
        <section className="border-b border-hairline bg-canvas py-16 md:py-24">
          <div className="framer-container max-w-[920px]">
            <Reveal immediate>
              <p className="framer-eyebrow">{pages.contact.header.eyebrow}</p>
              <h1 className="mt-4 font-serif text-[42px] leading-[1.08] tracking-[-0.02em] text-ink md:text-[52px] lg:text-[58px]">
                Let’s Connect.
              </h1>
              <p className="mt-5 max-w-[56ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {pages.contact.header.description}
              </p>

              <div className="mt-8">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 font-sans text-[13px] font-semibold text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.98]"
                >
                  <span>Email Me</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact Channels */}
        <section className="bg-subtle py-16 md:py-20">
          <div className="framer-container max-w-[920px]">
            <Reveal>
              <div className="divide-y divide-hairline border border-hairline bg-canvas px-7 md:px-10">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between py-7 transition-colors"
                >
                  <div>
                    <p className="framer-eyebrow">{pages.contact.labels.email}</p>
                    <p className="mt-1.5 font-serif text-[24px] leading-[1.2] text-ink transition-colors group-hover:text-accent">
                      {profile.email}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-7 transition-colors"
                >
                  <div>
                    <p className="framer-eyebrow">{pages.contact.labels.github}</p>
                    <p className="mt-1.5 font-serif text-[24px] leading-[1.2] text-ink transition-colors group-hover:text-accent">
                      {formatHandle(profile.github)}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-7 transition-colors"
                >
                  <div>
                    <p className="framer-eyebrow">{pages.contact.labels.linkedin}</p>
                    <p className="mt-1.5 font-serif text-[24px] leading-[1.2] text-ink transition-colors group-hover:text-accent">
                      {formatHandle(profile.linkedin)}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                {profile.googleScholar && (
                  <a
                    href={profile.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-7 transition-colors"
                  >
                    <div>
                      <p className="framer-eyebrow">
                        {pages.contact.labels.googleScholar}
                      </p>
                      <p className="mt-1.5 font-serif text-[24px] leading-[1.2] text-ink transition-colors group-hover:text-accent">
                        {pages.contact.labels.googleScholarText}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                )}

                {profile.orcid && (
                  <a
                    href={profile.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-7 transition-colors"
                  >
                    <div>
                      <p className="framer-eyebrow">{pages.contact.labels.orcid}</p>
                      <p className="mt-1.5 font-serif text-[24px] leading-[1.2] text-ink transition-colors group-hover:text-accent">
                        {pages.contact.labels.orcidText}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-8 font-sans text-[13px] text-muted">
                Based in {profile.location} · {profile.affiliation}
              </p>
            </Reveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
