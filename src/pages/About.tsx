import { ArrowUpRight, Compass, FileText, GraduationCap, Users, Wrench } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { resolveAsset } from '../utils/resolveAsset';

export default function About() {
  useDocumentMeta({
    title: pages.about.meta.title,
    description: pages.about.meta.description,
    path: '/about',
  });

  return (
    <PageTransition>
      <div className="text-ink">
        {/* Page Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-16 md:py-20">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10">
            <Reveal immediate>
              <p className="framer-eyebrow">About · Introduction</p>
              <h1 className="mt-4 font-serif text-[38px] font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-[48px] lg:text-[54px]">
                {profile.introductionTitle}
              </h1>
              <p className="mt-5 max-w-[64ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {profile.heroDescription}
              </p>
            </Reveal>

            <Reveal immediate delay={0.1}>
              <div className="mt-10 grid gap-8 border-t border-hairline pt-10 md:grid-cols-2 lg:gap-12">
                {profile.introductionParagraphs.map((para) => (
                  <p
                    key={para}
                    className="font-sans text-[15px] leading-[1.75] text-secondary"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Academic Background */}
        <section className="bg-weave-alt border-b border-hairline py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">01 / Education</p>
              </div>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                Academic Background
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="tech-frame bg-weave-card mt-10 border border-strong p-8 md:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-ink md:text-[28px]">
                      {profile.degree}
                    </h3>
                    <p className="mt-1.5 font-sans text-[14px] font-medium text-accent">
                      {profile.affiliation}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-faint">
                      {profile.location}
                    </p>
                  </div>

                  {siteConfig.features.showCgpa && (
                    <span className="border border-accent/40 bg-accent-tint px-4 py-1.5 font-mono text-[12px] font-medium text-accent">
                      CGPA · {profile.cgpa}
                    </span>
                  )}
                </div>

                <p className="mt-6 max-w-[68ch] font-sans text-[15px] leading-[1.72] text-muted">
                  {profile.academicFocusSummary}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="bg-weave-base border-b border-hairline py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <Wrench className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">02 / Toolkit</p>
              </div>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                Technical Skills
              </h2>
              <p className="mt-3 max-w-[60ch] font-sans text-[15px] text-muted">
                Core languages, frameworks, databases, libraries, and embedded hardware I work with.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {profile.skillGroups.map((group, idx) => (
                <Reveal key={group.category} delay={idx * 0.05}>
                  <div className="bg-weave-card flex h-full flex-col border border-hairline p-7 transition-colors hover:border-accent/50">
                    <h3 className="framer-eyebrow text-[10px]">{group.category}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="border border-strong bg-[#F0F1EF] px-3 py-1 font-mono text-[12px] text-secondary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Beyond Academics */}
        <section className="bg-weave-alt border-b border-hairline py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">03 / Perspective</p>
              </div>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                Beyond Academics
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {profile.beyondAcademics.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="bg-weave-card flex h-full flex-col border border-hairline p-8 transition-colors hover:border-strong">
                    <h3 className="font-serif text-[23px] font-medium leading-[1.25] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-sans text-[15px] leading-[1.7] text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* What I Am Exploring */}
        <section className="bg-weave-base border-b border-hairline py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">04 / On the Reading List</p>
              </div>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                What I Am Exploring
              </h2>
            </Reveal>

            <div className="mt-10 divide-y divide-hairline border-y border-hairline">
              {profile.currentlyExploring.map((item, idx) => (
                <Reveal key={item.topic} delay={idx * 0.04}>
                  <div className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                    <h3 className="flex items-baseline gap-3 font-sans text-[15px] font-medium text-ink md:col-span-4">
                      <span className="font-mono text-[11px] font-medium text-accent">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.topic}</span>
                    </h3>
                    <p className="font-sans text-[15px] leading-[1.65] text-muted md:col-span-8">
                      {item.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Resume */}
        {siteConfig.features.showResumeButton && (
          <section className="bg-weave-alt py-16 md:py-20">
            <div className="framer-container">
              <Reveal>
                <div className="tech-frame bg-weave-card flex flex-col justify-between gap-6 border border-strong p-8 sm:flex-row sm:items-center md:p-10">
                  <div>
                    <p className="framer-eyebrow">Curriculum Vitae</p>
                    <h2 className="mt-2 font-serif text-[26px] font-medium leading-[1.2] text-ink">
                      {pages.about.resumeSection.title}
                    </h2>
                    <p className="mt-2 font-sans text-[14px] text-muted">
                      {pages.about.resumeSection.description}
                    </p>
                  </div>
                  <a
                    href={resolveAsset(profile.resumePath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="titanium-btn-primary shrink-0"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>View Resume (PDF)</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  );
}
