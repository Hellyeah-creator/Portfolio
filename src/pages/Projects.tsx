import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, ExternalLink, Layers } from 'lucide-react';
import { KineticHeading } from '../components/KineticHeading';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { pages } from '../data/pages';
import { projects } from '../data/projects';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ProjectCategory } from '../types';

export default function Projects() {
  useDocumentMeta({
    title: pages.projects.meta.title,
    description: pages.projects.meta.description,
    path: '/projects',
  });

  const categories = pages.projects.categories;
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const visibleProjects = useMemo(() => getVisibleItems(projects), []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return visibleProjects;
    return visibleProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, visibleProjects]);

  return (
    <PageTransition>
      <div className="text-ink">
        {/* Page Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-14 md:py-20">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10">
            <Reveal immediate>
              <div className="inline-flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="framer-eyebrow">{pages.projects.header.eyebrow}</p>
              </div>
              <KineticHeading
                as="h1"
                text={pages.projects.header.title}
                className="mt-3 font-serif text-[42px] font-normal leading-[1.06] tracking-[-0.02em] text-ink md:text-[52px] lg:text-[60px]"
              />
              <p className="mt-4 max-w-[62ch] font-sans text-[15px] leading-[1.7] text-muted">
                {pages.projects.header.description}
              </p>
            </Reveal>

            {/* Category Filter Pills */}
            <Reveal immediate delay={0.1}>
              <div
                role="tablist"
                aria-label="Project categories"
                className="mt-10 flex flex-wrap gap-2.5"
              >
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`cursor-pointer rounded-md border px-4 py-2 font-sans text-[12.5px] font-medium transition-all duration-150 ${
                        active
                          ? 'border-ink bg-ink text-white'
                          : 'border-hairline bg-white/90 text-ink hover:border-strong hover:bg-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Horizontal Editorial Project Rows */}
        <section className="bg-weave-alt py-8 md:py-12">
          <div className="framer-container">
            {filteredProjects.length > 0 ? (
              <div className="divide-y divide-hairline">
                {filteredProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.04}>
                    <article className="grid gap-6 py-10 md:grid-cols-12 md:items-start md:gap-8 lg:gap-10">
                      {/* Left Column: Category & Timeframe */}
                      <div className="md:col-span-3">
                        <p className="framer-eyebrow text-[10.5px] text-ink/80">
                          {project.category.toUpperCase()}
                        </p>
                        <p className="mt-1.5 font-mono text-[12px] text-muted">
                          {project.timeframe}
                        </p>
                      </div>

                      {/* Middle Column: Title, Summary & Tech Tags */}
                      <div className="md:col-span-6">
                        <h2 className="font-serif text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-ink md:text-[32px]">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="transition-colors hover:text-accent"
                          >
                            {project.title}
                          </Link>
                        </h2>
                        <p className="mt-3 font-sans text-[14.5px] leading-[1.68] text-secondary">
                          {project.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.techTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-sm border border-hairline bg-[#F3F4F2] px-2.5 py-1 font-mono text-[11px] text-secondary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Column: Action Buttons with Symbols */}
                      <div className="flex flex-col gap-2.5 sm:flex-row md:col-span-3 md:flex-col">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="group inline-flex w-full items-center justify-between rounded-md border border-accent/25 bg-[#E9EFF8] px-4 py-2.5 font-sans text-[13px] font-medium text-ink transition-all duration-150 hover:border-accent hover:bg-[#DFE8F5]"
                        >
                          <span>Read case study</span>
                          <ArrowRight
                            className="h-4 w-4 text-accent transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex w-full items-center justify-between rounded-md border border-hairline bg-white px-4 py-2.5 font-sans text-[13px] font-medium text-ink transition-all duration-150 hover:border-strong hover:bg-[#FAFAF8]"
                          >
                            <span>Repository</span>
                            <Code2
                              className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                              aria-hidden="true"
                            />
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex w-full items-center justify-between rounded-md border border-hairline bg-white px-4 py-2.5 font-sans text-[13px] font-medium text-ink transition-all duration-150 hover:border-strong hover:bg-[#FAFAF8]"
                          >
                            <span>Live site</span>
                            <ExternalLink
                              className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="my-8 border border-hairline bg-white p-10 text-center">
                <p className="font-sans text-[15px] text-muted">
                  {pages.projects.emptyPrefix} {selectedCategory}.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
