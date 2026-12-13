import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal';
import { Reveal } from '../components/Reveal';
import { credentials } from '../data/credentials';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { researchInterests } from '../data/research';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { CredentialItem } from '../types';

const resolveAsset = (path: string) =>
  path.startsWith('/') ? `${import.meta.env.BASE_URL}${path.slice(1)}` : path;

const CREDENTIAL_BADGES: Record<string, string> = {
  'nptel-understanding-incubation-entrepreneurship-2026': 'Elite + Gold · Top 1%',
  'nptel-research-methodology-2026': 'Elite + Silver · Top 5%',
};

export default function Home() {
  useDocumentMeta({
    title: 'Suyash Srivastava — Computer Science & Engineering',
    description:
      'Computer Science undergraduate at VIT Chennai exploring algorithms, computer systems, embedded engineering and practical software.',
    path: '/',
  });

  const [selectedCert, setSelectedCert] = useState<CredentialItem | null>(null);

  const visibleInterests = getVisibleItems(researchInterests)
    .filter((item) => item.featuredOnHome)
    .sort((a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99));

  const visibleProjects = getVisibleItems(projects);
  const featuredProjects = visibleProjects
    .filter((p) => p.featuredOnHome)
    .sort((a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99));
  const moreProjects = visibleProjects.filter((p) => !p.featuredOnHome);

  const visibleExperiences = getVisibleItems(experiences).sort(
    (a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99)
  );

  const visibleCredentials = getVisibleItems(credentials);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-canvas text-ink">
      {/* HERO */}
      <section
        id="home"
        className="scroll-mt-20 border-b border-hairline bg-canvas py-16 md:py-24 lg:py-28"
      >
        <div className="framer-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal immediate delay={0}>
                <p className="framer-eyebrow">{profile.introLabel}</p>
              </Reveal>

              <Reveal immediate delay={0.08}>
                <h1 className="mt-5 font-serif text-[40px] leading-[1.08] tracking-[-0.02em] text-ink md:text-[46px] lg:text-[58px]">
                  {profile.tagline}
                </h1>
              </Reveal>

              <Reveal immediate delay={0.14}>
                <p className="mt-6 max-w-[58ch] font-sans text-[15px] leading-[1.7] text-muted md:text-[16px]">
                  {profile.heroDescription}
                </p>
              </Reveal>

              <Reveal immediate delay={0.2}>
                <div className="mt-7 border-l-2 border-accent pl-4">
                  <p className="font-sans text-[13px] font-semibold text-ink">
                    B.Tech Computer Science and Engineering
                  </p>
                  <p className="mt-0.5 font-sans text-[12px] text-muted">
                    {profile.affiliation} · {profile.location}
                  </p>
                </div>
              </Reveal>

              <Reveal immediate delay={0.26}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToProjects}
                    className="inline-flex cursor-pointer items-center justify-center bg-accent px-6 py-3 font-sans text-[13px] font-semibold text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.98]"
                  >
                    Explore My Work
                  </button>
                  <a
                    href={resolveAsset(profile.resumePath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center border border-hairline bg-canvas px-6 py-3 font-sans text-[13px] font-semibold text-ink transition-all duration-200 hover:border-ink hover:bg-subtle active:scale-[0.98]"
                  >
                    View Resume
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal immediate delay={0.18} y={24}>
                {profile.photoUrl ? (
                  <div className="aspect-[4/5] overflow-hidden border border-hairline bg-subtle">
                    <img
                      src={profile.photoUrl}
                      alt={`${profile.name} portrait`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-hairline bg-subtle px-8 py-12 text-center">
                    <span className="font-serif text-[48px] leading-none tracking-[-0.02em] text-accent md:text-[56px]">
                      S / S
                    </span>
                    <span className="mt-6 font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-muted">
                      Portrait Placeholder
                    </span>
                    <span className="mt-2 max-w-[24ch] font-sans text-[12px] leading-[1.6] text-muted">
                      A space for the person behind the work.
                    </span>
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / INTRODUCTION */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-hairline bg-canvas py-20 lg:py-28"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">01 / Introduction</p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
              {profile.introductionTitle}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-12">
            {profile.introductionParagraphs.map((para, idx) => (
              <Reveal key={para} delay={idx * 0.08}>
                <p className="font-sans text-[15px] leading-[1.75] text-muted">
                  {para}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-16 border-t border-hairline pt-12">
              <h3 className="font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink">
                Beyond Academics
              </h3>
              <div className="mt-8 grid gap-8 md:grid-cols-2 lg:gap-12">
                {profile.beyondAcademics.map((item) => (
                  <div
                    key={item.title}
                    className="border border-hairline bg-subtle p-7 transition-colors duration-200 hover:border-strong"
                  >
                    <h4 className="font-serif text-[22px] leading-[1.25] tracking-[-0.015em] text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-3 font-sans text-[14px] leading-[1.7] text-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 / INQUIRY */}
      <section
        id="research"
        className="scroll-mt-20 border-b border-hairline bg-subtle py-20 lg:py-28"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">02 / Inquiry</p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
              Research Interests
            </h2>
            <p className="mt-3 font-sans text-[15px] text-muted">
              Areas I am studying and exploring.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {visibleInterests.map((interest, idx) => (
              <Reveal key={interest.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between border border-hairline bg-canvas p-8 transition-colors duration-200 hover:border-accent/50">
                  <div>
                    <span className="font-sans text-[11px] font-semibold tracking-[0.06em] text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 font-serif text-[26px] leading-[1.2] tracking-[-0.02em] text-ink md:text-[28px]">
                      {interest.title}
                    </h3>
                  </div>
                  <p className="mt-6 font-sans text-[12px] leading-[1.6] text-muted">
                    {interest.tags.join(' · ')}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / ENGINEERING */}
      <section
        id="projects"
        className="scroll-mt-20 border-b border-hairline bg-canvas py-20 lg:py-28"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">03 / Engineering</p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
              Selected Work
            </h2>
            <p className="mt-3 max-w-[60ch] font-sans text-[15px] text-muted">
              A selection of engineering projects, software platforms and practical solutions.
            </p>
          </Reveal>

          {/* Featured Projects */}
          <div className="mt-14 space-y-20">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={0.05}>
                <article className="group border-b border-hairline pb-16 last:border-b-0 last:pb-0">
                  {/* Editorial Preview Frame */}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="flex aspect-[16/9] w-full flex-col items-center justify-center border border-hairline bg-subtle px-6 text-center transition-colors duration-300 hover:border-strong md:aspect-[21/9]"
                  >
                    {project.thumbnailUrl ? (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <span className="font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-accent transition-transform duration-300 group-hover:scale-[1.03] md:text-[40px] lg:text-[44px]">
                          {project.title}
                        </span>
                        <span className="mt-4 font-sans text-[10px] font-semibold tracking-[0.1em] uppercase text-muted">
                          Project {String(idx + 1).padStart(2, '0')} / Screenshot Placeholder
                        </span>
                      </>
                    )}
                  </Link>

                  {/* Project Details */}
                  <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-start lg:gap-10">
                    <div className="md:col-span-5">
                      <p className="framer-eyebrow">
                        {project.category.toUpperCase()} · {project.timeframe.toUpperCase()}
                      </p>
                      <h3 className="mt-2.5 font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 font-sans text-[12px] leading-[1.6] text-muted">
                        {project.techTags.join(' / ')}
                      </p>
                    </div>

                    <div className="md:col-span-7">
                      <p className="font-sans text-[15px] leading-[1.7] text-muted">
                        {project.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center gap-6">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="framer-link inline-flex items-center gap-1 font-sans text-[13px] font-semibold"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="framer-link inline-flex items-center gap-1 font-sans text-[13px] font-semibold"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* More Projects */}
          {moreProjects.length > 0 && (
            <div className="mt-20 border-t border-hairline pt-14">
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink">
                    More Projects
                  </h3>
                  <Link
                    to="/projects"
                    className="framer-link inline-flex items-center gap-1 font-sans text-[13px] font-semibold"
                  >
                    <span>View All Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {moreProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.05}>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="group flex h-full flex-col justify-between border border-hairline bg-canvas p-6 transition-all duration-200 hover:border-accent/50 hover:bg-subtle"
                    >
                      <div>
                        <h4 className="font-sans text-[16px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
                          {project.title}
                        </h4>
                        <p className="mt-2.5 font-sans text-[13px] leading-[1.65] text-muted">
                          {project.summary}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 font-sans text-[12px] font-semibold text-accent">
                        <span>Case study</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 04 / PRACTICE */}
      <section
        id="experience"
        className="scroll-mt-20 border-b border-hairline bg-subtle py-20 lg:py-28"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">04 / Practice</p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
              Experience &amp; Responsibilities
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-hairline border-y border-hairline">
            {visibleExperiences.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <article className="grid gap-6 py-10 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-4">
                    <p className="font-sans text-[13px] font-semibold text-ink">
                      {exp.startDate} – {exp.endDate ?? 'Present'}
                    </p>
                    {exp.statusNote && (
                      <p className="mt-1 font-sans text-[12px] text-accent">
                        {exp.statusNote}
                      </p>
                    )}
                    <p className="mt-1 font-sans text-[12px] text-muted">
                      {exp.location}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink">
                      {exp.role}
                    </h3>
                    <p className="mt-1.5 font-sans text-[14px] font-semibold text-accent">
                      {exp.organization}
                    </p>
                    {exp.courseCode && exp.courseTitle && (
                      <p className="mt-1 font-sans text-[12px] text-muted">
                        {exp.courseCode} · {exp.courseTitle}
                      </p>
                    )}
                    <p className="mt-4 font-sans text-[15px] leading-[1.7] text-muted">
                      {exp.summary}
                    </p>
                    {exp.responsibilities.length > 0 && (
                      <ul className="mt-4 space-y-1.5 font-sans text-[14px] leading-[1.65] text-muted">
                        {exp.responsibilities.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 bg-accent"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / TOOLKIT */}
      <section
        id="skills"
        className="scroll-mt-20 border-b border-hairline bg-canvas py-20 lg:py-28"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">05 / Toolkit</p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
              Technical Skills
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-hairline border-y border-hairline">
            {profile.skillGroups.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 0.04}>
                <div className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                  <h3 className="font-sans text-[14px] font-semibold tracking-[-0.01em] text-ink md:col-span-4">
                    {group.category}
                  </h3>
                  <p className="font-sans text-[15px] leading-[1.65] text-muted md:col-span-8">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 / CONTINUOUS LEARNING */}
      <section
        id="credentials"
        className="scroll-mt-20 border-b border-hairline bg-subtle py-20 lg:py-28"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">06 / Continuous Learning</p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
              Learning &amp; Credentials
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {visibleCredentials.map((cert, idx) => {
              const badge = CREDENTIAL_BADGES[cert.id];
              return (
                <Reveal key={cert.id} delay={idx * 0.06}>
                  <article className="group flex h-full flex-col border border-hairline bg-canvas transition-colors duration-200 hover:border-strong">
                    {cert.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="aspect-[16/11] w-full cursor-pointer overflow-hidden border-b border-hairline bg-subtle"
                        aria-label={`Preview ${cert.title} certificate`}
                      >
                        <img
                          src={resolveAsset(cert.imageUrl)}
                          alt={`${cert.title} — ${cert.issuer}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <p className="framer-eyebrow">
                          {cert.issuer} · {cert.completionDate}
                        </p>
                        <h3 className="mt-3 font-serif text-[24px] leading-[1.22] tracking-[-0.02em] text-ink md:text-[26px]">
                          {cert.title}
                        </h3>
                        {badge && (
                          <p className="mt-2 font-sans text-[12px] font-semibold text-accent">
                            {badge}
                          </p>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="framer-link inline-flex cursor-pointer items-center gap-1 font-sans text-[13px] font-semibold"
                        >
                          <span>View Certificate</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        {cert.pdfUrl && (
                          <a
                            href={resolveAsset(cert.pdfUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="framer-link inline-flex items-center gap-1 font-sans text-[12px] font-normal text-muted hover:text-ink"
                          >
                            <span>PDF</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 07 / ON THE READING LIST */}
      <section
        id="exploring"
        className="scroll-mt-20 border-b border-hairline bg-canvas py-20 lg:py-28"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">07 / On the Reading List</p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
              What I Am Exploring
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-hairline border-y border-hairline">
            {profile.currentlyExploring.map((item, idx) => (
              <Reveal key={item.topic} delay={idx * 0.04}>
                <div className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                  <h3 className="flex items-baseline gap-3 font-sans text-[15px] font-semibold tracking-[-0.01em] text-ink md:col-span-4">
                    <span className="font-sans text-[11px] font-semibold text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.topic}</span>
                  </h3>
                  <p className="font-sans text-[15px] leading-[1.65] text-muted md:col-span-8">
                    {item.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 08 / CONVERSATION */}
      <section
        id="contact"
        className="scroll-mt-20 bg-canvas py-24 lg:py-32"
      >
        <div className="framer-container">
          <Reveal>
            <p className="framer-eyebrow">08 / Conversation</p>
            <h2 className="mt-4 font-serif text-[40px] leading-[1.08] tracking-[-0.02em] text-ink md:text-[48px] lg:text-[56px]">
              Let’s Connect.
            </h2>
            <p className="mt-5 max-w-[54ch] font-sans text-[15px] leading-[1.7] text-muted md:text-[16px]">
              Interested in research, engineering, software development, or meaningful technical collaboration? Feel free to get in touch.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="framer-link font-sans text-[15px] font-semibold"
              >
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="framer-link font-sans text-[14px] font-semibold"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="framer-link font-sans text-[14px] font-semibold"
              >
                LinkedIn
              </a>
            </div>

            <div className="mt-9">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center bg-accent px-7 py-3.5 font-sans text-[13px] font-semibold text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.98]"
              >
                Email Me
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {selectedCert && (
        <CertificateModal
          credential={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </div>
  );
}
