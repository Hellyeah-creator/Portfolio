import { useMemo, useState } from 'react';
import { CertificateModal } from '../components/CertificateModal';
import { ArrowRightIcon } from '../components/Icons';
import { PageTransition } from '../components/PageTransition';
import { credentials } from '../data/credentials';
import { pages } from '../data/pages';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { CredentialCategory, CredentialItem } from '../types';

export default function Credentials() {
  useDocumentMeta({
    title: pages.credentials.meta.title,
    description: pages.credentials.meta.description,
    path: '/credentials',
  });

  const [selectedCategory, setSelectedCategory] = useState<'All' | CredentialCategory>('All');
  const [activeCredential, setActiveCredential] = useState<CredentialItem | null>(null);

  const verifiedCredentials = useMemo(() => {
    const items = getVisibleItems(credentials);
    return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return verifiedCredentials;
    return verifiedCredentials.filter((c) => c.category === selectedCategory);
  }, [verifiedCredentials, selectedCategory]);

  return (
    <PageTransition>
      <div className="view" data-view="/credentials">
        <div className="editorial">
          <div className="wrap">
            <header className="page-title">
              <div>
                <p className="mono">{pages.credentials.header.eyebrow}</p>
                <h1 tabIndex={-1}>{pages.credentials.header.title}</h1>
              </div>
              <p>{pages.credentials.header.description}</p>
            </header>

            <section className="section">
              <div
                aria-label="Credential categories"
                className="filterbar credential-filter"
                role="group"
              >
                {pages.credentials.categories.map((category) => (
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

              {filtered.length > 0 ? (
                <div className="recognition-grid">
                  {filtered.map((cred) => (
                    <article key={cred.id} className="recognition">
                      {cred.recognition ? (
                        <>
                          <div className="recognition-top">
                            <span className="mono">
                              {cred.issuer} · {cred.completionDate}
                            </span>
                            {cred.recognition.badge && (
                              <span className="award-label">{cred.recognition.badge}</span>
                            )}
                          </div>

                          {cred.recognition.score && (
                            <div className="award-stat">
                              <strong>{cred.recognition.score}</strong>
                              <div>
                                {cred.recognition.rank && <b>{cred.recognition.rank}</b>}
                                {cred.recognition.cohortDetail && (
                                  <small>{cred.recognition.cohortDetail}</small>
                                )}
                              </div>
                            </div>
                          )}

                          <h3>{cred.title}</h3>
                          <p className="award-detail">{cred.description}</p>
                        </>
                      ) : (
                        <>
                          <p className="mono">
                            {cred.issuer} · {cred.completionDate}
                          </p>
                          <h3>{cred.title}</h3>
                          <p className="award-detail">{cred.description}</p>
                        </>
                      )}

                      <button
                        type="button"
                        className="text-link cert-open"
                        onClick={() => setActiveCredential(cred)}
                      >
                        {pages.credentials.viewCertificateLabel}
                        <ArrowRightIcon />
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <div>
                    <p>{pages.credentials.emptyNote}</p>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      <CertificateModal
        credential={activeCredential}
        onClose={() => setActiveCredential(null)}
      />
    </PageTransition>
  );
}
