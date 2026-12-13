import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Code2, ExternalLink, FileText, Mail } from 'lucide-react';
import { KineticHeading } from '../components/KineticHeading';
import { MagneticWrap } from '../components/MagneticWrap';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { SectionDivider } from '../components/SectionDivider';
import { TiltCard } from '../components/TiltCard';
import { TitaniumSculpture } from '../components/TitaniumSculpture';
import { credentials } from '../data/credentials';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { researchInterests } from '../data/research';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { resolveAsset } from '../utils/resolveAsset';

const ROLE_LABELS = [
  'Computer Science Undergraduate · VIT Chennai',
  'Algorithms & Theoretical Computer Science',
  'Systems & Embedded Engineering',
] as const;

export default function Home() {
  useDocumentMeta({
    title: 'Suyash Srivastava — Computer Science & Engineering',
    description:
      'Computer Science undergraduate at VIT Chennai exploring algorithms, computer systems, embedded engineering and practical software.',
    path: '/',
  });

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_LABELS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const featuredProjects = getVisibleItems(projects)
    .filter((p) => p.featuredOnHome)
    .sort((a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99));

  const interestsCount = getVisibleItems(researchInterests).length;
  const experienceCount = getVisibleItems(experiences).length;
  const credentialsCount = getVisibleItems(credentials).length;

  const projectsCount = getVisibleItems(projects).length;

  const overviewCards = [
    {
      index: '01',
      eyebrow: 'Background & Toolkit',
      title: 'About',
      description:
        'Academic background at VIT Chennai, technical skills, reading list, and teaching beyond coursework.',
      meta: `${profile.skillGroups.length} skill groups`,
      to: '/about',
    },
    {
      index: '02',
      eyebrow: 'Inquiry',
      title: 'Research',
      description:
        'Foundational areas across algorithms, theoretical CS, computer systems, and empirical software engineering.',
      meta: `${interestsCount} research areas`,
      to: '/research',
    },
    {
      index: '03',
      eyebrow: 'Engineering',
      title: 'Projects',
      description:
        'Software platforms, embedded IoT hardware, and full-stack applications with detailed case studies.',
      meta: `${projectsCount} projects`,
      to: '/projects',
    },
    {
      index: '04',
      eyebrow: 'Practice',
      title: 'Experience',
      description:
        'Embedded systems internship work at AgroStack and undergraduate teaching assistance at VIT Chennai.',
      meta: `${experienceCount} roles`,
      to: '/experience',
    },
    {
      index: '05',
      eyebrow: 'Continuous Learning',
      title: 'Credentials',
      description:
        'Verified courses, NPTEL honors (Top 1% Gold & Top 5% Silver), and hackathon certificates.',
      meta: `${credentialsCount} certificates`,
      to: '/credentials',
    },
    {
      index: '06',
      eyebrow: 'Conversation',
      title: 'Contact',
      description:
        'Reach out via email, GitHub, or LinkedIn for research, engineering, and technical collaboration.',
      meta: 'Get in touch',
      to: '/contact',
    },
  ];

  return (
    <PageTransition>
      <div className="text-ink">
        {/* HERO */}
        <section className="bg-weave-base relative overflow-hidden border-b border-hairline py-12 sm:py-16 md:py-24 lg:py-28">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="framer-container relative z-10">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal immediate delay={0}>
                  <div className="inline-flex min-h-[28px] max-w-full items-center gap-2 border border-hairline bg-surface/80 px-3 py-1 backdrop-blur-xs">
                    <motion.span
                      className="h-1.5 w-1.5 shrink-0 bg-accent"
                      aria-hidden="true"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={roleIndex}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="framer-eyebrow text-[10px] leading-[1.35] tracking-[0.06em] sm:text-[11px] sm:tracking-[0.1em]"
                      >
                        {ROLE_LABELS[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </Reveal>

                <KineticHeading
                  as="h1"
                  text={profile.tagline}
                  delay={0.08}
                  className="mt-5 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px] md:text-[48px] lg:text-[58px]"
                />

                <Reveal immediate delay={0.13}>
                  <p className="mt-6 max-w-[58ch] font-sans text-[15px] leading-[1.72] text-muted md:text-[16px]">
                    {profile.heroDescription}
                  </p>
                </Reveal>

                <Reveal immediate delay={0.19}>
                  <div className="mt-8 border-l border-accent/70 pl-4">
                    <p className="font-sans text-[13px] font-medium text-ink">
                      B.Tech Computer Science and Engineering
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      {profile.affiliation} · {profile.location}
                    </p>
                  </div>
                </Reveal>

                <Reveal immediate delay={0.25}>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <MagneticWrap>
                      <Link to="/projects" className="titanium-btn-primary">
                        <span>Explore Projects</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </MagneticWrap>
                    <MagneticWrap strength={0.14}>
                      <a
                        href={resolveAsset(profile.resumePath)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="titanium-btn-secondary"
                      >
                        <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>View Resume</span>
                      </a>
                    </MagneticWrap>
                  </div>
                </Reveal>
              </div>

              <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:col-span-5 lg:max-w-none">
                <Reveal immediate delay={0.16} y={24}>
                  <div className="relative">
                    {/* Live luminous outer glow extending around the portrait frame */}
                    <div className="portrait-glow portrait-glow-a" aria-hidden="true" />
                    <div className="portrait-glow portrait-glow-b" aria-hidden="true" />
                    <div className="portrait-card-glow tech-frame relative z-10 aspect-[4/5] w-full overflow-hidden border border-strong bg-white p-8">
                      {profile.photoUrl ? (
                        <img
                          src={resolveAsset(profile.photoUrl)}
                          alt={`${profile.name} portrait`}
                          className="relative z-10 h-full w-full object-cover"
                        />
                      ) : (
                        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center text-center">
                          <span className="font-serif text-[52px] font-medium leading-none tracking-[-0.03em] text-accent md:text-[60px]">
                            S / S
                          </span>
                          <span className="mt-6 font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-secondary">
                            Portrait Placeholder
                          </span>
                          <span className="mt-2 max-w-[24ch] font-sans text-[12px] leading-[1.6] text-muted">
                            A space for the person behind the work.
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 01 / ENGINEERING PHILOSOPHY + INTERACTIVE 3D SCULPTURE */}
        <section className="bg-weave-alt border-b border-hairline py-20 lg:py-24">
          <div className="framer-container">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="framer-eyebrow">01 / Perspective</p>
                  <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-ink md:text-[38px]">
                    {profile.introductionTitle}
                  </h2>
                  <p className="mt-5 max-w-[60ch] font-sans text-[15px] leading-[1.75] text-secondary">
                    {profile.introductionParagraphs[0]}
                  </p>
                  <p className="mt-4 max-w-[60ch] font-sans text-[15px] leading-[1.75] text-muted">
                    {profile.introductionParagraphs[1]}
                  </p>
                  <SectionDivider className="mt-8" />
                  <div className="mt-6 flex flex-wrap items-center gap-8 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                    <span>
                      <strong className="font-semibold text-ink">{profile.cgpa}</strong> CGPA
                    </span>
                    <span>
                      <strong className="font-semibold text-ink">{interestsCount}</strong> Research Areas
                    </span>
                    <span>
                      <strong className="font-semibold text-ink">{credentialsCount}</strong> Credentials
                    </span>
                  </div>
                </Reveal>
              </div>
              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <Reveal delay={0.12} y={20}>
                  <TitaniumSculpture />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / EXPLORE PAGES */}
        <section className="bg-weave-base border-b border-hairline py-20 lg:py-24">
          <div className="framer-container">
            <Reveal>
              <p className="framer-eyebrow">02 / Overview</p>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[38px]">
                Explore the Portfolio
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {overviewCards.map((card, idx) => (
                <Reveal key={card.to} delay={idx * 0.06}>
                  <TiltCard maxTilt={2.6} className="h-full">
                    <Link
                      to={card.to}
                      className="tech-frame bg-weave-card group flex h-full flex-col justify-between border border-hairline p-8 transition-all duration-250 hover:border-accent/55 hover:shadow-[0_12px_32px_-18px_rgba(32,39,51,0.16)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="framer-eyebrow">
                            {card.index} / {card.eyebrow}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="mt-4 font-serif text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                          {card.title}
                        </h3>
                        <p className="mt-3 font-sans text-[14px] leading-[1.7] text-muted">
                          {card.description}
                        </p>
                      </div>
                      <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.04em] text-accent">
                        {card.meta} →
                      </p>
                    </Link>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / SELECTED WORK HIGHLIGHT */}
        <section className="bg-weave-alt border-b border-hairline py-20 lg:py-24">
          <div className="framer-container">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="framer-eyebrow">03 / Selected Work</p>
                  <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[38px]">
                    Featured Projects
                  </h2>
                </div>
                <Link
                  to="/projects"
                  className="framer-link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featuredProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.06}>
                  <TiltCard maxTilt={3} className="h-full">
                    <div className="tech-frame bg-weave-card group flex h-full flex-col justify-between border border-hairline p-7 transition-all duration-250 hover:border-accent/55 hover:shadow-[0_12px_32px_-18px_rgba(32,39,51,0.16)]">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <p className="framer-eyebrow text-[10px]">
                            {project.category} · {project.timeframe}
                          </p>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="mt-3.5 font-serif text-[23px] font-medium leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                          <Link to={`/projects/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-3 font-sans text-[13.5px] leading-[1.68] text-muted">
                          {project.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.techTags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-sm border border-strong bg-[#F0F1EF] px-2 py-0.5 font-mono text-[10.5px] text-secondary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 flex flex-col gap-2 border-t border-hairline pt-4">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center justify-between rounded-md border border-accent/25 bg-[#E9EFF8] px-3.5 py-2 font-sans text-[12.5px] font-medium text-ink transition-colors hover:border-accent hover:bg-[#DFE8F5]"
                        >
                          <span>Read case study</span>
                          <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        </Link>
                        <div className="flex gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex flex-1 items-center justify-between rounded-md border border-hairline bg-white px-3 py-1.5 font-sans text-[12px] font-medium text-ink transition-colors hover:border-strong"
                            >
                              <span>Repository</span>
                              <Code2 className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                            </a>
                          )}
                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center rounded-md border border-hairline bg-white px-2.5 py-1.5 text-muted transition-colors hover:border-strong hover:text-accent"
                              aria-label={`${project.title} live site`}
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / CONVERSATION */}
        <section className="bg-weave-base py-20 lg:py-24">
          <div className="framer-container">
            <Reveal>
              <div className="tech-frame bg-weave-card flex flex-col justify-between gap-8 border border-strong p-8 md:flex-row md:items-center md:p-12">
                <div className="max-w-[52ch]">
                  <p className="framer-eyebrow">04 / Conversation</p>
                  <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink md:text-[40px]">
                    Let’s Connect.
                  </h2>
                  <p className="mt-3 font-sans text-[15px] leading-[1.7] text-muted">
                    Interested in research, engineering, software development, or meaningful technical collaboration?
                  </p>
                </div>

                <MagneticWrap>
                  <Link to="/contact" className="titanium-btn-primary shrink-0">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Get in Touch</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </MagneticWrap>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
