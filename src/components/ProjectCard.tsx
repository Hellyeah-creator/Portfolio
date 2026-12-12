import { Link } from 'react-router-dom';
import { pages } from '../data/pages';
import type { Project } from '../types';
import { ArrowRightIcon, CodeRepoIcon, ExternalBoxIcon } from './Icons';

interface ProjectCardProps {
  project: Project;
  variant?: 'home' | 'directory';
}

export function ProjectCard({ project, variant = 'directory' }: ProjectCardProps) {
  const tags = variant === 'home' ? project.techTags.slice(0, 3) : project.techTags;

  return (
    <article className="feature">
      <div className="feature-copy">
        {variant === 'home' ? (
          <p className="mono">
            {project.category} / {project.timeframe}
          </p>
        ) : (
          <p className="mono">
            <span className="project-category">{project.category}</span>
            <span className="sr-only"> / </span>
            <span className="project-date">{project.timeframe}</span>
          </p>
        )}

        <h3>
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p>{project.summary}</p>

        <div className="feature-tags">
          <ul aria-label="Topics and technologies" className="taglist">
            {tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="feature-links project-actions">
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`${pages.projects.actionLabels.readCaseStudy}: ${project.title}`}
            className="project-action action-primary action-forward"
          >
            {pages.projects.actionLabels.readCaseStudy}
            <ArrowRightIcon />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${pages.projects.actionLabels.repository} (opens in a new tab)`}
              className="project-action action-secondary action-repo"
            >
              {pages.projects.actionLabels.repository}
              <CodeRepoIcon />
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${pages.projects.actionLabels.liveSite} (opens in a new tab)`}
              className="project-action action-secondary action-external"
            >
              {pages.projects.actionLabels.liveSite}
              <ExternalBoxIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
