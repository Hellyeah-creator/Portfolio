import { useMemo, useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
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

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const visibleProjects = useMemo(() => getVisibleItems(projects), []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return visibleProjects;
    return visibleProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, visibleProjects]);

  return (
    <PageTransition>
      <div className="view" data-view="/projects">
        <div className="editorial">
          <div className="wrap">
            <header className="page-title compact-title">
              <div>
                <p className="mono">{pages.projects.header.eyebrow}</p>
                <h1 tabIndex={-1}>{pages.projects.header.title}</h1>
              </div>
            </header>

            <section className="section">
              <div className="directory-tools">
                <div
                  aria-label="Project categories"
                  className="filterbar project-filter"
                  role="group"
                >
                  {pages.projects.categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      className="filter"
                      aria-pressed={selectedCategory === category}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <p aria-live="polite" className="mono project-count sr-only" role="status">
                {filteredProjects.length}{' '}
                {filteredProjects.length === 1 ? 'project' : 'projects'}
              </p>

              {filteredProjects.length > 0 ? (
                <div className="feature-grid project-directory">
                  {filteredProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} variant="directory" />
                  ))}
                </div>
              ) : (
                <div className="directory-empty">
                  <h2>{pages.projects.emptyTitle}</h2>
                  <p>{pages.projects.emptyHint}</p>
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => setSelectedCategory('All')}
                  >
                    {pages.projects.resetFiltersLabel}
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
