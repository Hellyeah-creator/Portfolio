import { ArrowLeft, ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { pages } from '../data/pages';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { resolveAsset } from '../utils/resolveAsset';
import NotFound from './NotFound';

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug && p.visible);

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

  const sections = [
    { title: titles.overview, content: caseStudy.overview },
    { title: titles.problemStatement, content: caseStudy.problemStatement },
    { title: titles.motivation, content: caseStudy.motivation },
    { title: titles.solution, content: caseStudy.solution },
  ];

  return (
    <PageTransition>
      <article className="text-ink">
        {/* Header */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-14 md:py-20">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10 max-w-[920px]">
            <Reveal immediate>
              <Link
                to="/projects"
                className="framer-link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pages.projectDetails.backLabel}</span>
              </Link>

              <p className="framer-eyebrow mt-8">
                {project.category} · {project.timeframe}
              </p>

              <h1 className="mt-3 font-serif text-[38px] font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-[46px] lg:text-[54px]">
                {project.title}
              </h1>

              <p className="mt-5 max-w-[64ch] font-sans text-[16px] leading-[1.72] text-muted">
                {project.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {caseStudy.links.liveDemo && (
                  <a
                    href={caseStudy.links.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="titanium-btn-primary"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {caseStudy.links.github && (
                  <a
                    href={caseStudy.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="titanium-btn-secondary"
                  >
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Body Sections */}
        <section className="bg-weave-alt py-14 md:py-20">
          <div className="framer-container max-w-[920px]">
            <div className="tech-frame bg-weave-card divide-y divide-hairline border border-strong px-7 md:px-12">
              {sections.map((sec) => (
                <div key={sec.title} className="py-9">
                  <h2 className="font-serif text-[25px] font-medium leading-[1.2] text-ink">
                    {sec.title}
                  </h2>
                  <p className="mt-3 font-sans text-[15px] leading-[1.75] text-secondary">
                    {sec.content}
                  </p>
                </div>
              ))}

              <div className="py-9">
                <h2 className="font-serif text-[25px] font-medium leading-[1.2] text-ink">
                  {titles.architecture}
                </h2>
                <p className="mt-3 font-sans text-[15px] leading-[1.75] text-secondary">
                  {caseStudy.architecture}
                </p>
                {caseStudy.architectureDiagram && (
                  <div className="mt-6 border border-hairline bg-[#1D2430] p-4">
                    <img
                      src={resolveAsset(caseStudy.architectureDiagram)}
                      alt={`${project.title} architecture diagram`}
                      loading="lazy"
                      className="w-full object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="py-9">
                <h2 className="font-serif text-[25px] font-medium leading-[1.2] text-ink">
                  {titles.technologyStack}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {caseStudy.technologyStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-strong bg-[#1D2430] px-3 py-1 font-mono text-[12px] text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="py-9">
                <h2 className="font-serif text-[25px] font-medium leading-[1.2] text-ink">
                  {titles.individualContribution}
                </h2>
                <p className="mt-3 font-sans text-[15px] leading-[1.75] text-secondary">
                  {caseStudy.individualContribution}
                </p>
              </div>

              <div className="py-9">
                <h2 className="font-serif text-[25px] font-medium leading-[1.2] text-ink">
                  {titles.implementation}
                </h2>
                <p className="mt-3 font-sans text-[15px] leading-[1.75] text-secondary">
                  {caseStudy.implementation}
                </p>
              </div>

              <div className="py-9">
                <h2 className="font-serif text-[25px] font-medium leading-[1.2] text-ink">
                  {titles.resultsAndLimitations}
                </h2>
                <p className="mt-3 font-sans text-[15px] leading-[1.75] text-secondary">
                  {caseStudy.resultsAndLimitations}
                </p>
              </div>

              <div className="py-9">
                <h2 className="font-serif text-[25px] font-medium leading-[1.2] text-ink">
                  {titles.links}
                </h2>
                <div className="mt-4 flex flex-wrap gap-6">
                  {caseStudy.links.github && (
                    <a
                      href={caseStudy.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="framer-link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {caseStudy.links.liveDemo && (
                    <a
                      href={caseStudy.links.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="framer-link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {caseStudy.links.documentation && (
                    <a
                      href={caseStudy.links.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="framer-link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Documentation</span>
                    </a>
                  )}
                  {caseStudy.links.relatedResearch && (
                    <Link
                      to={caseStudy.links.relatedResearch}
                      className="framer-link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Related Research</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
