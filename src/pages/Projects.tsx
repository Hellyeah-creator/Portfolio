import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GeometricAccent } from '../components/GeometricAccent';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { pages } from '../data/pages';
import { projects } from '../data/projects';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ProjectCategory } from '../types';
import { resolveAsset } from '../utils/resolveAsset';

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

  const getCount = (cat: 'All' | ProjectCategory) =>
    cat === 'All'
      ? visibleProjects.length
      : visibleProjects.filter((p) => p.category === cat).length;

  return (
    <PageTransition>
      <div className="text-ink">
        {/* Page Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-16 md:py-20">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10">
            <Reveal immediate>
              <p className="framer-eyebrow">{pages.projects.header.eyebrow}</p>
              <h1 className="mt-4 font-serif text-[38px] font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-[48px] lg:text-[54px]">
                {pages.projects.header.title}
              </h1>
              <p className="mt-5 max-w-[62ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {pages.projects.header.description}
              </p>
            </Reveal>

            {/* Category Filter Tabs */}
            <Reveal immediate delay={0.1}>
              <div
                role="tablist"
                aria-label="Project categories"
                className="mt-10 flex flex-wrap gap-2"
              >
                {categories.map((category) => {
                  const count = getCount(category);
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`cursor-pointer border px-4 py-2 font-mono text-[11px] font-medium tracking-[0.04em] transition-colors ${
                        active
                          ? 'border-accent bg-accent text-[#0D1117]'
                          : 'border-strong bg-surface/60 text-muted hover:border-accent/60 hover:text-ink'
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Project Gallery */}
        <section className="bg-weave-alt py-16 md:py-20">
          <div className="framer-container">
            {filteredProjects.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2">
                {filteredProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={(idx % 2) * 0.06}>
                    <article className="tech-frame bg-weave-card group flex h-full flex-col border border-hairline transition-all duration-250 hover:-translate-y-0.5 hover:border-accent/55">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden border-b border-hairline bg-[#141921] px-6 text-center"
                      >
                        <GeometricAccent className="pointer-events-none absolute inset-0 h-full w-full opacity-35 transition-opacity duration-300 group-hover:opacity-70" />
                        {project.thumbnailUrl ? (
                          <img
                            src={resolveAsset(project.thumbnailUrl)}
                            alt={project.title}
                            loading="lazy"
                            className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="relative z-10">
                            <span className="font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                              {project.title}
                            </span>
                            <p className="mt-3 font-mono text-[10px] tracking-[0.1em] uppercase text-faint">
                              {project.category} · {project.timeframe}
                            </p>
                          </div>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-7">
                        <div>
                          <p className="framer-eyebrow text-[10px]">
                            {project.category} · {project.timeframe}
                          </p>
                          <h2 className="mt-2.5 font-serif text-[25px] font-medium leading-[1.2] tracking-[-0.02em] text-ink">
                            <Link
                              to={`/projects/${project.slug}`}
                              className="transition-colors hover:text-accent"
                            >
                              {project.title}
                            </Link>
                          </h2>
                          <p className="mt-3 font-sans text-[14px] leading-[1.7] text-muted">
                            {project.summary}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {project.techTags.slice(0, 6).map((tag) => (
                              <span
                                key={tag}
                                className="border border-strong bg-[#141921] px-2.5 py-0.5 font-mono text-[11px] text-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-hairline pt-5">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="framer-link inline-flex items-center gap-1 font-mono text-[12px] font-medium"
                          >
                            <span>View Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[12px] text-muted transition-colors hover:text-ink"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[12px] text-muted transition-colors hover:text-ink"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="bg-weave-card border border-hairline p-10 text-center">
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
