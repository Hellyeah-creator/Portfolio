import { PageTransition } from '../components/PageTransition';
import { PublicationCard } from '../components/PublicationCard';
import { pages } from '../data/pages';
import {
  futureResearchDirection,
  publications,
  researchExperiences,
  researchInterests,
} from '../data/research';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Research() {
  useDocumentMeta({
    title: pages.research.meta.title,
    description: pages.research.meta.description,
    path: '/research',
  });

  const visibleInterests = getVisibleItems(researchInterests);
  const visiblePublications = getVisibleItems(publications);
  const visibleExperiences = getVisibleItems(researchExperiences);

  return (
    <PageTransition>
      <div className="view" data-view="/research">
        <div className="editorial">
          <div className="wrap">
            <header className="page-title">
              <div>
                <p className="mono">{pages.research.header.eyebrow}</p>
                <h1 tabIndex={-1}>{pages.research.header.title}</h1>
              </div>
              <p>{pages.research.header.description}</p>
            </header>

            <section className="section">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.research.interestsSection.eyebrow}</p>
                  <h2>{pages.research.interestsSection.title}</h2>
                  <p>{pages.research.interestsSection.description}</p>
                </div>
              </div>

              <div className="research-grid">
                {visibleInterests.map((interest) => (
                  <article key={interest.id} className="research-item">
                    <div>
                      <h3>{interest.title}</h3>
                      <p>{interest.description}</p>
                      <ul aria-label="Topics and technologies" className="taglist">
                        {interest.tags.map((tag) => (
                          <li key={tag} className="tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section split">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.research.publicationsSection.eyebrow}</p>
                  <h2>{pages.research.publicationsSection.title}</h2>
                </div>
              </div>

              <div>
                {visiblePublications.length > 0 ? (
                  <div className="publication-list">
                    {visiblePublications.map((pub) => (
                      <PublicationCard key={pub.id} publication={pub} />
                    ))}
                  </div>
                ) : (
                  <div className="publication-status">
                    <p>{pages.research.publicationsSection.emptyNote}</p>
                    <p>{pages.research.publicationsSection.emptyLine2}</p>
                  </div>
                )}
              </div>
            </section>

            {visibleExperiences.length > 0 && (
              <section className="section split">
                <div className="section-head">
                  <div>
                    <p className="mono">{pages.research.experienceSection.eyebrow}</p>
                    <h2>{pages.research.experienceSection.title}</h2>
                  </div>
                </div>

                <div className="prose">
                  {visibleExperiences.map((exp) => (
                    <article key={exp.id} className="learning">
                      <h3>{exp.topic}</h3>
                      <div>
                        <p>{exp.problemInvestigated}</p>
                        <p>{exp.methodology}</p>
                        <p>{exp.individualContribution}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section className="section split">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.research.futureSection.eyebrow}</p>
                  <h2>{pages.research.futureSection.title}</h2>
                </div>
              </div>
              <p className="prose">{futureResearchDirection}</p>
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
