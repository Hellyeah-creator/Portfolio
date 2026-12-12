import { useMemo, useState } from 'react';
import { ExperienceCard } from '../components/ExperienceCard';
import { PageTransition } from '../components/PageTransition';
import { experiences } from '../data/experience';
import { pages } from '../data/pages';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ExperienceType } from '../types';

export default function Experience() {
  useDocumentMeta({
    title: pages.experience.meta.title,
    description: pages.experience.meta.description,
    path: '/experience',
  });

  const [selectedType, setSelectedType] = useState<'All' | ExperienceType>('All');
  const visibleExperiences = useMemo(() => getVisibleItems(experiences), []);

  const filteredExperiences = useMemo(() => {
    if (selectedType === 'All') return visibleExperiences;
    return visibleExperiences.filter((e) => e.type === selectedType);
  }, [selectedType, visibleExperiences]);

  return (
    <PageTransition>
      <div className="view" data-view="/experience">
        <div className="editorial">
          <div className="wrap">
            <header className="page-title compact-title">
              <div>
                <p className="mono">{pages.experience.header.eyebrow}</p>
                <h1 tabIndex={-1}>{pages.experience.header.title}</h1>
              </div>
            </header>

            <section className="section">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.experience.sectionEyebrow}</p>
                  <h2>{pages.experience.sectionTitle}</h2>
                </div>
              </div>

              <div aria-label="Filter experience" className="filterbar" role="group">
                {pages.experience.types.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className="filter"
                    aria-pressed={selectedType === type}
                    onClick={() => setSelectedType(type)}
                  >
                    {type}
                  </button>
                ))}
                <span aria-live="polite" className="count mono sr-only" role="status">
                  {String(filteredExperiences.length).padStart(2, '0')}{' '}
                  {filteredExperiences.length === 1 ? 'entry' : 'entries'}
                </span>
              </div>

              {filteredExperiences.length > 0 ? (
                filteredExperiences.map((exp) => (
                  <ExperienceCard key={exp.id} experience={exp} />
                ))
              ) : (
                <div className="empty">
                  <div>
                    <h3>{pages.experience.emptyTitle}</h3>
                    <p>{pages.experience.emptyDescription}</p>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
