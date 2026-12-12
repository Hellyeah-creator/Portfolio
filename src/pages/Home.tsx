import { Link } from 'react-router-dom';
import { ExperienceCard } from '../components/ExperienceCard';
import { ArrowRightIcon } from '../components/Icons';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
import { ResumeButton } from '../components/ResumeButton';
import { SocialLinks } from '../components/SocialLinks';
import { experiences } from '../data/experience';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { researchInterests } from '../data/research';
import { getHomeFeaturedItems, siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Home() {
  useDocumentMeta({
    title: pages.home.meta.title,
    description: pages.home.meta.description,
    path: '/',
  });

  const featuredInterests = getHomeFeaturedItems(researchInterests);
  const featuredProjects = getHomeFeaturedItems(projects);
  const featuredExperiences = getHomeFeaturedItems(experiences);

  const showResearchInterests =
    siteConfig.tabs.research &&
    siteConfig.homeSections.showResearchInterests &&
    featuredInterests.length > 0;

  const showFeaturedProjects =
    siteConfig.tabs.projects &&
    siteConfig.homeSections.showFeaturedProjects &&
    featuredProjects.length > 0;

  const showExperienceSnapshot =
    siteConfig.tabs.experience &&
    siteConfig.homeSections.showExperienceSnapshot &&
    featuredExperiences.length > 0;

  const primaryCta = siteConfig.tabs.projects
    ? { label: pages.home.primaryCtaLabels.projects, to: '/projects' }
    : siteConfig.tabs.research
      ? { label: pages.home.primaryCtaLabels.research, to: '/research' }
      : { label: pages.home.primaryCtaLabels.about, to: '/about' };

  return (
    <PageTransition>
      <div className="view" data-view="/">
        <div className="editorial">
          <div className="wrap">
            {/* Hero */}
            <section className="hero">
              <div className="hero-kicker mono">
                <span>
                  <i aria-hidden="true" className="dot" />
                  {profile.introLabel}
                </span>
              </div>

              <div className="nameplate">
                <h1 tabIndex={-1}>
                  <span>{profile.firstName}</span>
                  <em>{profile.lastName}</em>
                </h1>
              </div>

              <div className="hero-copy">
                <p className="hero-deck">
                  {profile.heroDeck.prefix}{' '}
                  <strong className="inline-emphasis">
                    {profile.heroDeck.emphasis}
                  </strong>
                </p>
                <p className="intro">{profile.heroDescription}</p>

                <div className="actions">
                  <Link to={primaryCta.to} className="btn primary">
                    {primaryCta.label}
                    <ArrowRightIcon />
                  </Link>
                  <ResumeButton />
                </div>

                <div className="hero-social">
                  <SocialLinks />
                </div>
              </div>
            </section>

            {/* Profile Overview */}
            {siteConfig.homeSections.showIntroduction && (
              <section className="section split profile-overview">
                <div className="section-head">
                  <div>
                    <p className="mono">{pages.home.aboutEyebrow}</p>
                    <h2>{profile.introductionTitle}</h2>
                  </div>
                </div>

                <div className="prose profile-copy">
                  {profile.introductionParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}

                  {(siteConfig.tabs.about || siteConfig.tabs.credentials) && (
                    <div className="section-cta-group">
                      {siteConfig.tabs.about && (
                        <Link to="/about" className="section-cta section-cta-primary">
                          <span className="section-cta-copy">
                            <strong>{pages.home.aboutCtas.profileTitle}</strong>
                            <small>{pages.home.aboutCtas.profileSubtitle}</small>
                          </span>
                          <ArrowRightIcon />
                        </Link>
                      )}
                      {siteConfig.tabs.credentials && (
                        <Link to="/credentials" className="section-cta section-cta-secondary">
                          <span className="section-cta-copy">
                            <strong>{pages.home.aboutCtas.credentialsTitle}</strong>
                            <small>{pages.home.aboutCtas.credentialsSubtitle}</small>
                          </span>
                          <ArrowRightIcon />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Home Facts Bar */}
            {profile.homeFacts.length > 0 && (
              <div className="facts home-profile-facts">
                {profile.homeFacts.map((fact) => (
                  <div key={fact.label}>
                    <span className="mono">{fact.label}</span>
                    <strong>{fact.value}</strong>
                    <small>{fact.detail}</small>
                  </div>
                ))}
              </div>
            )}

            {/* Experience Snapshot */}
            {showExperienceSnapshot && (
              <section className="section discovery-section">
                <div className="section-head">
                  <div className="discovery-heading-cluster">
                    <p className="mono">{pages.home.experienceSnapshot.eyebrow}</p>
                    <h2>{pages.home.experienceSnapshot.title}</h2>
                    <Link
                      to="/experience"
                      className="section-cta section-discover"
                    >
                      <span className="section-cta-copy">
                        <strong>{pages.home.experienceSnapshot.actionLabel}</strong>
                      </span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </div>

                {featuredExperiences.map((exp) => (
                  <ExperienceCard key={exp.id} experience={exp} compact />
                ))}
              </section>
            )}

            {/* Featured Projects */}
            {showFeaturedProjects && (
              <section className="section discovery-section" id="selected-work">
                <div className="section-head">
                  <div className="discovery-heading-cluster">
                    <p className="mono">{pages.home.featuredProjects.eyebrow}</p>
                    <h2>{pages.home.featuredProjects.title}</h2>
                    <p>{pages.home.featuredProjects.description}</p>
                    <Link
                      to="/projects"
                      className="section-cta section-discover"
                    >
                      <span className="section-cta-copy">
                        <strong>{pages.home.featuredProjects.actionLabel}</strong>
                      </span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </div>

                <div className="feature-grid selected-work">
                  {featuredProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} variant="home" />
                  ))}
                </div>
              </section>
            )}

            {/* Research Interests */}
            {showResearchInterests && (
              <section className="section discovery-section">
                <div className="section-head">
                  <div className="discovery-heading-cluster">
                    <p className="mono">{pages.home.researchInterests.eyebrow}</p>
                    <h2>{pages.home.researchInterests.title}</h2>
                    <p>{pages.home.researchInterests.description}</p>
                    <Link
                      to="/research"
                      className="section-cta section-discover"
                    >
                      <span className="section-cta-copy">
                        <strong>{pages.home.researchInterests.actionLabel}</strong>
                      </span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </div>

                <div className="research-grid">
                  {featuredInterests.map((interest) => (
                    <article key={interest.id} className="research-item">
                      <div>
                        <h3>{interest.title}</h3>
                        <p>{interest.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
