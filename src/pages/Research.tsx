import { Compass, FileText, FlaskConical } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { PublicationCard } from '../components/PublicationCard';
import { Reveal } from '../components/Reveal';
import { pages } from '../data/pages';
import {
  futureResearchDirection,
  publications,
  researchExperiences,
  researchInterests,
} from '../data/research';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Research() {
  useDocumentMeta({
    title: pages.research.meta.title,
    description: pages.research.meta.description,
    path: '/research',
  });

  const visibleInterests = getVisibleItems(researchInterests);
  const visiblePublications = getVisibleItems(publications);
  const visibleExperiences = getVisibleItems(researchExperiences);

  return (
    <PageTransition>
      <div className="text-ink">
        {/* Page Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-16 md:py-20">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10">
            <Reveal immediate>
              <div className="inline-flex items-center gap-2">
                <FlaskConical className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">{pages.research.header.eyebrow}</p>
              </div>
              <h1 className="mt-4 font-serif text-[38px] font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-[48px] lg:text-[54px]">
                {pages.research.header.title}
              </h1>
              <p className="mt-5 max-w-[62ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {pages.research.header.description}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Research Interests */}
        <section className="bg-weave-alt border-b border-hairline py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <p className="framer-eyebrow">01 / Areas of Inquiry</p>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                {pages.research.interestsSection.title}
              </h2>
              <p className="mt-3 max-w-[60ch] font-sans text-[15px] text-muted">
                {pages.research.interestsSection.description}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {visibleInterests.map((interest, idx) => (
                <Reveal key={interest.id} delay={idx * 0.05}>
                  <article className="bg-weave-card flex h-full flex-col justify-between border border-hairline p-8 transition-all duration-250 hover:-translate-y-0.5 hover:border-accent/55">
                    <div>
                      <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-accent">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-3 font-serif text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-ink">
                        {interest.title}
                      </h3>
                      <p className="mt-3 font-sans text-[14px] leading-[1.7] text-muted">
                        {interest.description}
                      </p>
                    </div>
                    <p className="mt-6 font-mono text-[11px] text-faint">
                      {interest.tags.join(' · ')}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Publications & Manuscripts */}
        <section className="bg-weave-base border-b border-hairline py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">02 / Manuscripts</p>
              </div>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                {pages.research.publicationsSection.title}
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-8">
                {visiblePublications.length > 0 ? (
                  <div className="space-y-6">
                    {visiblePublications.map((pub) => (
                      <PublicationCard key={pub.id} publication={pub} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-weave-card border border-hairline p-8">
                    <p className="max-w-[65ch] font-sans text-[15px] leading-[1.7] text-muted">
                      {pages.research.publicationsSection.emptyNote}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Research Experience */}
        {visibleExperiences.length > 0 && (
          <section className="bg-weave-alt border-b border-hairline py-16 md:py-20">
            <div className="framer-container">
              <Reveal>
                <p className="framer-eyebrow">03 / Investigations</p>
                <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                  {pages.research.experienceSection.title}
                </h2>
              </Reveal>
              <div className="mt-10 space-y-6">
                {visibleExperiences.map((exp) => (
                  <article
                    key={exp.id}
                    className="bg-weave-card border border-hairline p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-[24px] font-medium text-ink">
                        {exp.topic}
                      </h3>
                      <span className="border border-strong bg-[#F0F1EF] px-3 py-1 font-mono text-[11px] text-secondary">
                        {exp.currentStatus}
                      </span>
                    </div>
                    <p className="mt-3 font-sans text-[15px] leading-[1.7] text-muted">
                      {exp.problemInvestigated}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Future Research Direction */}
        <section className="bg-weave-alt py-16 md:py-20">
          <div className="framer-container">
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">Looking Ahead</p>
              </div>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[36px]">
                {pages.research.futureSection.title}
              </h2>
              <p className="mt-5 max-w-[66ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {futureResearchDirection}
              </p>
            </Reveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
