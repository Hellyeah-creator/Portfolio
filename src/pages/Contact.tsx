import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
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
      <div className="text-ink">
        {/* Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-16 md:py-24">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10 max-w-[920px]">
            <Reveal immediate>
              <p className="framer-eyebrow">{pages.contact.header.eyebrow}</p>
              <h1 className="mt-4 font-serif text-[42px] font-medium leading-[1.06] tracking-[-0.03em] text-ink md:text-[52px] lg:text-[58px]">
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

        {/* Contact Channels */}
        <section className="bg-weave-alt py-16 md:py-20">
          <div className="framer-container max-w-[920px]">
            <Reveal>
              <div className="tech-frame bg-weave-card divide-y divide-hairline border border-strong px-7 md:px-10">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between gap-4 py-7 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-[#F0F1EF] text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="framer-eyebrow text-[10px]">{pages.contact.labels.email}</p>
                      <p className="mt-1 break-all font-serif text-[20px] font-medium leading-[1.25] text-ink transition-colors group-hover:text-accent sm:break-words sm:text-[23px]">
                        {profile.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-7 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-[#F0F1EF] text-accent">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="framer-eyebrow text-[10px]">{pages.contact.labels.github}</p>
                      <p className="mt-1 break-all font-serif text-[19px] font-medium leading-[1.25] text-ink transition-colors group-hover:text-accent sm:break-words sm:text-[23px]">
                        {formatHandle(profile.github)}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-7 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-[#F0F1EF] text-accent">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="framer-eyebrow text-[10px]">{pages.contact.labels.linkedin}</p>
                      <p className="mt-1 break-all font-serif text-[19px] font-medium leading-[1.25] text-ink transition-colors group-hover:text-accent sm:break-words sm:text-[23px]">
                        {formatHandle(profile.linkedin)}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-8 font-mono text-[11px] text-faint">
                Based in {profile.location} · {profile.affiliation}
              </p>
            </Reveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
