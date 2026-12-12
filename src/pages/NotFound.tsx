import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { pages } from '../data/pages';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta({
    title: pages.notFound.meta.title,
    description: pages.notFound.meta.description,
    path: '/404',
  });

  return (
    <PageTransition>
      <div className="view" data-view="/404">
        <div className="editorial">
          <div className="wrap">
            <header className="page-title">
              <div>
                <p className="mono">{pages.notFound.eyebrow}</p>
                <h1 tabIndex={-1}>{pages.notFound.title}</h1>
              </div>
              <p>{pages.notFound.description}</p>
            </header>

            <div className="actions" style={{ marginTop: '28px', display: 'flex', gap: '12px' }}>
              <Link to="/" className="btn primary">
                {pages.notFound.homeButtonLabel}
              </Link>
              {siteConfig.tabs.projects && (
                <Link to="/projects" className="btn secondary">
                  {pages.notFound.projectsButtonLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
