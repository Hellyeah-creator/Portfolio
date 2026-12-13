import { useMemo, useState } from 'react';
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
      <div className="bg-canvas text-ink">
        {/* Page Header */}
        <section className="border-b border-hairline bg-canvas py-16 md:py-20">
          <div className="framer-container">
            <Reveal immediate>
              <p className="framer-eyebrow">{pages.experience.header.eyebrow}</p>
              <h1 className="mt-4 font-serif text-[40px] leading-[1.08] tracking-[-0.02em] text-ink md:text-[48px] lg:text-[54px]">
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
                      className={`cursor-pointer border px-4 py-2 font-sans text-[12px] font-semibold transition-colors ${
                        active
                          ? 'border-accent bg-accent text-white'
                          : 'border-hairline bg-canvas text-muted hover:border-ink hover:text-ink'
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
        <section className="bg-subtle py-16 md:py-20">
          <div className="framer-container">
            {filteredExperiences.length > 0 ? (
              <div className="divide-y divide-hairline border border-hairline bg-canvas px-7 md:px-10">
                {filteredExperiences.map((exp, idx) => (
                  <Reveal key={exp.id} delay={idx * 0.06}>
                    <article className="grid gap-6 py-10 md:grid-cols-12 md:gap-10">
                      <div className="md:col-span-4">
                        <span className="framer-eyebrow">{exp.type}</span>
                        <p className="mt-2 font-sans text-[14px] font-semibold text-ink">
                          {exp.startDate} – {exp.endDate ?? 'Present'}
                        </p>
                        {exp.statusNote && (
                          <p className="mt-1 font-sans text-[12px] text-accent">
                            {exp.statusNote}
                          </p>
                        )}
                        <p className="mt-1 font-sans text-[12px] text-muted">
                          {exp.location}
                        </p>
                      </div>

                      <div className="md:col-span-8">
                        <h2 className="font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink">
                          {exp.role}
                        </h2>
                        <p className="mt-1.5 font-sans text-[14px] font-semibold text-accent">
                          {exp.organization}
                        </p>
                        {exp.courseCode && exp.courseTitle && (
                          <p className="mt-1 font-sans text-[12px] text-muted">
                            {exp.courseCode} · {exp.courseTitle}
                            {exp.term ? ` · ${exp.term}` : ''}
                          </p>
                        )}
                        <p className="mt-4 font-sans text-[15px] leading-[1.7] text-muted">
                          {exp.summary}
                        </p>
                        {exp.responsibilities.length > 0 && (
                          <ul className="mt-4 space-y-2 font-sans text-[14px] leading-[1.65] text-muted">
                            {exp.responsibilities.map((item) => (
                              <li key={item} className="flex gap-2.5">
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-accent"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-hairline bg-subtle px-2.5 py-0.5 font-sans text-[11px] font-medium text-muted"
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
              <div className="border border-hairline bg-canvas p-10 text-center">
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
