import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, CodeRepoIcon, ExternalBoxIcon } from '../components/Icons';
import { PageTransition } from '../components/PageTransition';
import { pages } from '../data/pages';
import { projects } from '../data/projects';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import NotFound from './NotFound';

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const visibleProjects = useMemo(() => getVisibleItems(projects), []);
  const projectIndex = visibleProjects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? visibleProjects[projectIndex] : undefined;

  const [activeSectionId, setActiveSectionId] = useState('case-0');
  const [indexOpen, setIndexOpen] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(max-width: 740px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 740px)');
    const onChange = () => setIndexOpen(!mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useDocumentMeta({
    title: project ? project.title : pages.projectDetails.notFoundMeta.title,
    description: project
      ? project.summary
      : pages.projectDetails.notFoundMeta.description,
    path: slug ? `/projects/${slug}` : '/projects',
  });

  if (!project) {
    return <NotFound />;
  }

  const { caseStudy } = project;
  const titles = pages.projectDetails.sectionTitles;
  const prevProject = projectIndex > 0 ? visibleProjects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < visibleProjects.length - 1 ? visibleProjects[projectIndex + 1] : null;

  const jumpItems = [
    { id: 'case-0', label: titles.overview },
    { id: 'case-1', label: titles.problemStatement },
    { id: 'case-2', label: titles.motivation },
    { id: 'case-3', label: titles.solution },
    { id: 'case-4', label: titles.architecture },
    { id: 'case-5', label: titles.technologyStack },
    { id: 'case-6', label: titles.individualContribution },
    { id: 'case-7', label: titles.implementation },
    { id: 'case-8', label: titles.resultsAndLimitations },
  ];

  const handleJump = (id: string) => {
    setActiveSectionId(id);
    if (window.matchMedia('(max-width: 740px)').matches) {
      setIndexOpen(false);
    }
    const el = document.getElementById(id);
    if (el) {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  };

  return (
    <PageTransition>
      <div className="view case-view" data-view={`/projects/${project.slug}`}>
        <div className="editorial">
          <div className="wrap">
            <Link to="/projects" className="text-link back-link inline-action">
              <ArrowLeftIcon />
              {pages.projectDetails.backLabel}
            </Link>

            <header className="page-title">
              <div>
                <p className="mono">{project.category}</p>
                <h1
                  className={project.title.length > 18 ? 'long-title' : undefined}
                  tabIndex={-1}
                >
                  {project.title}
                </h1>
              </div>
              <p>{project.summary}</p>
            </header>

            <div className="case-topbar">
              <div className="case-date">
                <span className="mono">{pages.projectDetails.dateLabel}</span>
                <p className="mono case-meta">{project.timeframe}</p>
              </div>
              <div className="case-top-actions">
                {caseStudy.links.github && (
                  <a
                    href={caseStudy.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn primary"
                  >
                    {pages.projectDetails.viewRepoLabel}
                    <ArrowRightIcon />
                  </a>
                )}
                {caseStudy.links.liveDemo && (
                  <a
                    href={caseStudy.links.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn secondary"
                  >
                    {pages.projectDetails.visitLiveLabel}
                    <ArrowRightIcon />
                  </a>
                )}
              </div>
            </div>

            <div className="case-reading">
              <aside className="case-sidebar">
                <details
                  aria-label="Case study sections"
                  className="case-index"
                  open={indexOpen}
                  onToggle={(e) => setIndexOpen(e.currentTarget.open)}
                >
                  <summary>{pages.projectDetails.indexSummaryLabel}</summary>
                  <div className="case-index-links">
                    {jumpItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="case-jump"
                        aria-current={activeSectionId === item.id ? 'location' : undefined}
                        onClick={() => handleJump(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </details>
              </aside>

              <div className="case-study">
                <section className="case-section">
                  <h2 id="case-0" tabIndex={-1}>
                    {titles.overview}
                  </h2>
                  <p>{caseStudy.overview}</p>
                </section>

                <section className="case-section">
                  <h2 id="case-1" tabIndex={-1}>
                    {titles.problemStatement}
                  </h2>
                  <p>{caseStudy.problemStatement}</p>
                </section>

                <section className="case-section">
                  <h2 id="case-2" tabIndex={-1}>
                    {titles.motivation}
                  </h2>
                  <p>{caseStudy.motivation}</p>
                </section>

                <section className="case-section">
                  <h2 id="case-3" tabIndex={-1}>
                    {titles.solution}
                  </h2>
                  <p>{caseStudy.solution}</p>
                </section>

                <section className="case-section">
                  <h2 id="case-4" tabIndex={-1}>
                    {titles.architecture}
                  </h2>
                  <p>{caseStudy.architecture}</p>
                  {caseStudy.architectureDiagram && (
                    <figure className="case-photo">
                      <img
                        src={caseStudy.architectureDiagram}
                        alt={`${project.title} architecture diagram`}
                        loading="lazy"
                      />
                    </figure>
                  )}
                </section>

                <section className="case-section">
                  <h2 id="case-5" tabIndex={-1}>
                    {titles.technologyStack}
                  </h2>
                  <ul aria-label="Technology stack" className="taglist">
                    {caseStudy.technologyStack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="case-section">
                  <h2 id="case-6" tabIndex={-1}>
                    {titles.individualContribution}
                  </h2>
                  <p>{caseStudy.individualContribution}</p>
                </section>

                <section className="case-section">
                  <h2 id="case-7" tabIndex={-1}>
                    {titles.implementation}
                  </h2>
                  <p>{caseStudy.implementation}</p>
                </section>

                <section className="case-section">
                  <h2 id="case-8" tabIndex={-1}>
                    {titles.resultsAndLimitations}
                  </h2>
                  <p>{caseStudy.resultsAndLimitations}</p>
                </section>
              </div>
            </div>

            <div className="actions case-actions">
              {caseStudy.links.github && (
                <a
                  href={caseStudy.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn primary"
                >
                  {pages.projectDetails.readFullRepoLabel}
                  <CodeRepoIcon />
                </a>
              )}
              {caseStudy.links.liveDemo && (
                <a
                  href={caseStudy.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn secondary"
                >
                  {pages.projectDetails.openLiveLabel}
                  <ExternalBoxIcon />
                </a>
              )}
              <Link to="/projects" className="btn secondary">
                {pages.projectDetails.backBottomLabel}
                <ArrowLeftIcon />
              </Link>
            </div>

            {(prevProject || nextProject) && (
              <nav aria-label="More projects" className="case-next">
                {prevProject && (
                  <Link to={`/projects/${prevProject.slug}`} className="case-neighbor">
                    <span className="mono">{pages.projectDetails.prevProjectLabel}</span>
                    <strong>{prevProject.title}</strong>
                  </Link>
                )}
                {nextProject && (
                  <Link to={`/projects/${nextProject.slug}`} className="case-neighbor">
                    <span className="mono">{pages.projectDetails.nextProjectLabel}</span>
                    <strong>{nextProject.title}</strong>
                    <ArrowRightIcon />
                  </Link>
                )}
              </nav>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
