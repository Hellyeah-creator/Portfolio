import { useMemo, useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { experiences } from '../data/experience';
import { pages } from '../data/pages';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ExperienceType } from '../types';

export default function Experience() {
  useDocumentMeta({
    title: pages.experience.meta.title,
    description: pages.experience.meta.description,
    path: '/experience',
  });

  const types = pages.experience.types;
  const [selectedType, setSelectedType] = useState<'All' | ExperienceType>('All');
  const visibleExperiences = useMemo(() => getVisibleItems(experiences), []);

  const filteredExperiences = useMemo(() => {
    if (selectedType === 'All') return visibleExperiences;
    return visibleExperiences.filter((e) => e.type === selectedType);
  }, [selectedType, visibleExperiences]);

  const getCount = (type: 'All' | ExperienceType) =>
    type === 'All'
      ? visibleExperiences.length
      : visibleExperiences.filter((e) => e.type === type).length;

  return (
    <PageTransition>
      <div className="text-ink">
        {/* Page Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-16 md:py-20">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10">
            <Reveal immediate>
              <div className="inline-flex items-center gap-2">
                <Briefcase className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">{pages.experience.header.eyebrow}</p>
              </div>
              <h1 className="mt-4 font-serif text-[38px] font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-[48px] lg:text-[54px]">
                {pages.experience.header.title}
              </h1>
              <p className="mt-5 max-w-[62ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {pages.experience.header.description}
              </p>
            </Reveal>

            {/* Type Filter Tabs */}
            <Reveal immediate delay={0.1}>
              <div
                role="tablist"
                aria-label="Experience types"
                className="mt-10 flex flex-wrap gap-2"
              >
                {types.map((type) => {
                  const count = getCount(type);
                  const active = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedType(type)}
                      className={`cursor-pointer border px-4 py-2 font-mono text-[11px] font-medium tracking-[0.04em] transition-colors ${
                        active
                          ? 'border-accent bg-accent text-white'
                          : 'border-strong bg-surface/60 text-muted hover:border-accent/60 hover:text-ink'
                      }`}
                    >
                      {type} ({count})
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Editorial Timeline */}
        <section className="bg-weave-alt py-16 md:py-20">
          <div className="framer-container">
            {filteredExperiences.length > 0 ? (
              <div className="tech-frame bg-weave-card divide-y divide-hairline border border-strong px-7 md:px-10">
                {filteredExperiences.map((exp, idx) => (
                  <Reveal key={exp.id} delay={idx * 0.06}>
                    <article className="grid gap-6 py-10 md:grid-cols-12 md:gap-10">
                      <div className="flex flex-col gap-2.5 md:col-span-4 md:border-r md:border-hairline md:pr-8">
                        <span className="framer-eyebrow inline-flex w-fit items-center border border-accent/25 bg-[#E9EFF8] px-2.5 py-0.5 text-[10px]">
                          {exp.type}
                        </span>
                        <p className="mt-1 flex items-center gap-2 font-sans text-[14px] font-medium text-ink">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                          <span>{exp.startDate} – {exp.endDate ?? 'Present'}</span>
                        </p>
                        {exp.statusNote && (
                          <p className="font-mono text-[11px] text-accent">
                            {exp.statusNote}
                          </p>
                        )}
                        <p className="flex items-center gap-2 font-mono text-[11.5px] text-muted">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
                          <span>{exp.location}</span>
                        </p>
                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="mt-3 hidden flex-wrap gap-1.5 border-t border-hairline pt-4 md:flex">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-sm border border-hairline bg-[#F3F4F2] px-2 py-0.5 font-mono text-[10.5px] text-secondary"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-8">
                        <h2 className="font-serif text-[27px] font-medium leading-[1.2] tracking-[-0.02em] text-ink">
                          {exp.role}
                        </h2>
                        <p className="mt-1.5 font-sans text-[14px] font-medium text-accent">
                          {exp.organization}
                        </p>
                        {exp.courseCode && exp.courseTitle && (
                          <p className="mt-1 font-mono text-[11px] text-muted">
                            {exp.courseCode} · {exp.courseTitle}
                            {exp.term ? ` · ${exp.term}` : ''}
                          </p>
                        )}
                        <p className="mt-4 font-sans text-[15px] leading-[1.72] text-secondary">
                          {exp.summary}
                        </p>
                        {exp.responsibilities.length > 0 && (
                          <ul className="mt-4 space-y-2 font-sans text-[14px] leading-[1.65] text-muted">
                            {exp.responsibilities.map((item) => (
                              <li key={item} className="flex gap-2.5">
                                <span
                                  className="mt-2.5 h-1 w-1 shrink-0 bg-accent"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-1.5 md:hidden">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-sm border border-hairline bg-[#F3F4F2] px-2.5 py-0.5 font-mono text-[11px] text-secondary"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="bg-weave-card border border-hairline p-10 text-center">
                <p className="font-sans text-[15px] text-muted">
                  {pages.experience.emptyPrefix} {selectedType}.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
