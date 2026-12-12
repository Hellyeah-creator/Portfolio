import { useState } from 'react';
import { profile } from '../data/profile';
import type { Publication } from '../types';
import { DocumentIcon, ExternalBoxIcon } from './Icons';

interface PublicationCardProps {
  publication: Publication;
}

export function PublicationCard({ publication }: PublicationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="publication-card">
      <div className="publication-meta">
        <span className="role-label">{publication.status}</span>
        <span className="mono">{publication.year}</span>
      </div>

      <h3>{publication.title}</h3>

      <p className="publication-authors">
        {publication.authors.map((author, idx) => (
          <span key={author}>
            {idx > 0 && ', '}
            {author === profile.name ? <strong>{author}</strong> : author}
          </span>
        ))}
      </p>

      <p className="mono publication-venue">
        {publication.venue}
        {publication.doi ? ` · DOI: ${publication.doi}` : ''}
      </p>

      <div className="publication-links">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="text-link"
        >
          {expanded ? 'Hide abstract' : 'Read abstract'}
        </button>

        {publication.pdfUrl && (
          <a
            href={publication.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <DocumentIcon />
            <span>PDF</span>
          </a>
        )}

        {publication.officialUrl && (
          <a
            href={publication.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <ExternalBoxIcon />
            <span>Publisher</span>
          </a>
        )}
      </div>

      {expanded && <p className="publication-abstract">{publication.abstract}</p>}
    </article>
  );
}
