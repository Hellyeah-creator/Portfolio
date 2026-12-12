import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CertificateModal } from '../components/CertificateModal';
import { ArrowRightIcon, LargeDocumentIcon, MapPinIcon } from '../components/Icons';
import { PageTransition } from '../components/PageTransition';
import { ResumeButton } from '../components/ResumeButton';
import { credentials } from '../data/credentials';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { getVisibleItems, siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { CredentialItem } from '../types';

export default function About() {
  useDocumentMeta({
    title: pages.about.meta.title,
    description: pages.about.meta.description,
    path: '/about',
  });

  const [activeCredential, setActiveCredential] = useState<CredentialItem | null>(null);

  const featuredAchievements = useMemo(
    () =>
      getVisibleItems(credentials).filter(
        (c) => c.recognition?.featuredAchievement
      ),
    []
  );

  return (
    <PageTransition>
      <div className="view" data-view="/about">
        <div className="editorial">
          <div className="wrap">
            <header className="page-title">
              <div>
                <p className="mono">{pages.about.header.eyebrow}</p>
                <h1 tabIndex={-1}>{pages.about.header.title}</h1>
              </div>
            </header>

            {/* Education */}
            <section className="section split">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.about.educationSection.eyebrow}</p>
                  <h2>{pages.about.educationSection.title}</h2>
                </div>
              </div>
              <div className="prose">
                <p className="education-label">
                  {profile.affiliation}, {profile.location}
                </p>
                <h3 className="lead">{profile.degree}</h3>
                {siteConfig.features.showCgpa && (
                  <p className="mono" style={{ marginBottom: '12px' }}>
                    CGPA: {profile.cgpa}
                  </p>
                )}
                <p>{profile.heroDescription}</p>
                <p>{profile.academicFocusSummary}</p>
              </div>
            </section>

            {/* Location */}
            <section className="section split about-location">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.about.locationSection.eyebrow}</p>
                  <h2>{pages.about.locationSection.title}</h2>
                </div>
              </div>
              <div className="prose location-detail">
                <MapPinIcon />
                <div>
                  <h3>{profile.hometown}</h3>
                </div>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="section">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.about.skillsSection.eyebrow}</p>
                  <h2>{pages.about.skillsSection.title}</h2>
                  <p>{pages.about.skillsSection.description}</p>
                </div>
              </div>

              <div className="skill-grid">
                {profile.skillGroups.map((group) => (
                  <article key={group.category} className="skill">
                    <p className="mono">{pages.about.skillsSection.toolkitLabel}</p>
                    <h3>{group.category}</h3>
                    <ul aria-label="Topics and technologies" className="taglist">
                      {group.items.map((item) => (
                        <li key={item} className="tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Currently Exploring */}
            {profile.currentlyExploring.length > 0 && (
              <section className="section split">
                <div className="section-head">
                  <div>
                    <p className="mono">{pages.home.currentlyExploring.eyebrow}</p>
                    <h2>{pages.home.currentlyExploring.title}</h2>
                    <p>{pages.home.currentlyExploring.description}</p>
                  </div>
                </div>
                <div>
                  {profile.currentlyExploring.map((item) => (
                    <article key={item.topic} className="learning">
                      <h3>{item.topic}</h3>
                      <p>{item.note}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Beyond Academics */}
            {profile.beyondAcademics.length > 0 && (
              <section className="section split">
                <div className="section-head">
                  <div>
                    <p className="mono">{pages.about.beyondAcademicsSection.eyebrow}</p>
                    <h2>{pages.about.beyondAcademicsSection.title}</h2>
                  </div>
                </div>
                <div className="prose">
                  {profile.beyondAcademics.map((item) => (
                    <article key={item.title} className="learning">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Selected Achievements */}
            {siteConfig.tabs.credentials && featuredAchievements.length > 0 && (
              <section className="section">
                <div className="section-head">
                  <div>
                    <p className="mono">{pages.about.achievementsSection.eyebrow}</p>
                    <h2>{pages.about.achievementsSection.title}</h2>
                  </div>
                </div>

                <div className="recognition-grid">
                  {featuredAchievements.map((cred) => (
                    <article key={cred.id} className="recognition">
                      <div className="recognition-top">
                        <span className="mono">
                          {cred.issuer} · {cred.completionDate}
                        </span>
                        {cred.recognition?.badge && (
                          <span className="award-label">{cred.recognition.badge}</span>
                        )}
                      </div>

                      {cred.recognition?.score && (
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

                      <div className="recognition-actions">
                        <button
                          type="button"
                          className="text-link cert-open"
                          onClick={() => setActiveCredential(cred)}
                        >
                          {pages.credentials.viewCertificateLabel}
                          <ArrowRightIcon />
                        </button>

                        <Link to="/credentials" className="text-link">
                          {pages.credentials.archiveLinkLabel}
                          <ArrowRightIcon />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Resume Callout */}
            {siteConfig.features.showResumeButton && (
              <section className="section callout-section">
                <div className="band editorial-callout resume-callout">
                  <div className="callout-main">
                    <div className="callout-heading">
                      <span aria-hidden="true" className="callout-document">
                        <LargeDocumentIcon />
                      </span>
                      <div className="callout-title">
                        <span className="callout-kicker">
                          {pages.about.resumeCallout.kicker}
                        </span>
                        <h2>{pages.about.resumeCallout.title}</h2>
                      </div>
                    </div>
                    <p>{pages.about.resumeCallout.description}</p>
                  </div>

                  <div className="callout-actions">
                    <ResumeButton className="btn callout-primary" />
                    <p className="callout-detail">{pages.about.resumeCallout.detail}</p>
                  </div>
                </div>
              </section>
            )}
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
