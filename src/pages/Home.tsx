import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { credentials } from '../data/credentials';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { researchInterests } from '../data/research';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { resolveAsset } from '../utils/resolveAsset';

export default function Home() {
  useDocumentMeta({
    title: 'Suyash Srivastava — Computer Science & Engineering',
    description:
      'Computer Science undergraduate at VIT Chennai exploring algorithms, computer systems, embedded engineering and practical software.',
    path: '/',
  });

  const featuredProjects = getVisibleItems(projects)
    .filter((p) => p.featuredOnHome)
    .sort((a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99));

  const interestsCount = getVisibleItems(researchInterests).length;
  const experienceCount = getVisibleItems(experiences).length;
  const credentialsCount = getVisibleItems(credentials).length;

  const overviewCards = [
    {
      index: '01',
      eyebrow: 'Background & Toolkit',
      title: 'About',
      description:
        'Academic background at VIT Chennai, technical skills, current reading list, and teaching beyond coursework.',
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
      eyebrow: 'Practice',
      title: 'Experience',
      description:
        'Embedded systems internship work at AgroStack and undergraduate teaching assistance at VIT Chennai.',
      meta: `${experienceCount} roles`,
      to: '/experience',
    },
    {
      index: '04',
      eyebrow: 'Continuous Learning',
      title: 'Credentials',
      description:
        'Verified courses, NPTEL honors (Top 1% Gold & Top 5% Silver), and hackathon certificates.',
      meta: `${credentialsCount} certificates`,
      to: '/credentials',
    },
  ];

  return (
    <PageTransition>
      <div className="bg-canvas text-ink">
        {/* HERO */}
        <section className="border-b border-hairline bg-canvas py-16 md:py-24 lg:py-28">
          <div className="framer-container">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal immediate delay={0}>
                  <p className="framer-eyebrow">{profile.introLabel}</p>
                </Reveal>

                <Reveal immediate delay={0.07}>
                  <h1 className="mt-5 font-serif text-[40px] leading-[1.08] tracking-[-0.02em] text-ink md:text-[46px] lg:text-[58px]">
                    {profile.tagline}
                  </h1>
                </Reveal>

                <Reveal immediate delay={0.13}>
                  <p className="mt-6 max-w-[58ch] font-sans text-[15px] leading-[1.7] text-muted md:text-[16px]">
                    {profile.heroDescription}
                  </p>
                </Reveal>

                <Reveal immediate delay={0.19}>
                  <div className="mt-7 border-l-2 border-accent pl-4">
                    <p className="font-sans text-[13px] font-semibold text-ink">
                      B.Tech Computer Science and Engineering
                    </p>
                    <p className="mt-0.5 font-sans text-[12px] text-muted">
                      {profile.affiliation} · {profile.location}
                    </p>
                  </div>
                </Reveal>

                <Reveal immediate delay={0.25}>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 bg-accent px-6 py-3 font-sans text-[13px] font-semibold text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.98]"
                    >
                      <span>Explore Projects</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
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
                <Reveal immediate delay={0.16} y={24}>
                  {profile.photoUrl ? (
                    <div className="aspect-[4/5] overflow-hidden border border-hairline bg-subtle">
                      <img
                        src={resolveAsset(profile.photoUrl)}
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

        {/* 01 / EXPLORE PAGES */}
        <section className="border-b border-hairline bg-subtle py-20 lg:py-24">
          <div className="framer-container">
            <Reveal>
              <p className="framer-eyebrow">01 / Overview</p>
              <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
                Explore the Portfolio
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {overviewCards.map((card, idx) => (
                <Reveal key={card.to} delay={idx * 0.06}>
                  <Link
                    to={card.to}
                    className="group flex h-full flex-col justify-between border border-hairline bg-canvas p-8 transition-all duration-200 hover:border-accent/60"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="framer-eyebrow">
                          {card.index} / {card.eyebrow}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 font-serif text-[28px] leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                        {card.title}
                      </h3>
                      <p className="mt-3 font-sans text-[14px] leading-[1.7] text-muted">
                        {card.description}
                      </p>
                    </div>
                    <p className="mt-6 font-sans text-[12px] font-semibold text-accent">
                      {card.meta} →
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / SELECTED WORK HIGHLIGHT */}
        <section className="border-b border-hairline bg-canvas py-20 lg:py-24">
          <div className="framer-container">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="framer-eyebrow">02 / Selected Work</p>
                  <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[36px] lg:text-[42px]">
                    Featured Projects
                  </h2>
                </div>
                <Link
                  to="/projects"
                  className="framer-link inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featuredProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.06}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group flex h-full flex-col border border-hairline bg-canvas transition-colors duration-200 hover:border-accent/60"
                  >
                    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center border-b border-hairline bg-subtle px-4 text-center">
                      <span className="font-serif text-[22px] leading-[1.2] tracking-[-0.02em] text-accent transition-transform duration-300 group-hover:scale-[1.03]">
                        {project.title}
                      </span>
                      <span className="mt-2 font-sans text-[10px] font-semibold tracking-[0.08em] uppercase text-muted">
                        Project {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="framer-eyebrow">
                          {project.category} · {project.timeframe}
                        </p>
                        <h3 className="mt-2.5 font-serif text-[22px] leading-[1.25] text-ink transition-colors group-hover:text-accent">
                          {project.title}
                        </h3>
                        <p className="mt-2 font-sans text-[13px] leading-[1.65] text-muted">
                          {project.summary}
                        </p>
                      </div>
                      <p className="mt-5 inline-flex items-center gap-1 font-sans text-[12px] font-semibold text-accent">
                        <span>Read case study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / CONVERSATION */}
        <section className="bg-canvas py-20 lg:py-24">
          <div className="framer-container">
            <Reveal>
              <div className="flex flex-col justify-between gap-8 border border-hairline bg-subtle p-8 md:flex-row md:items-center md:p-12">
                <div className="max-w-[50ch]">
                  <p className="framer-eyebrow">03 / Conversation</p>
                  <h2 className="mt-3 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-ink md:text-[40px]">
                    Let’s Connect.
                  </h2>
                  <p className="mt-3 font-sans text-[15px] leading-[1.7] text-muted">
                    Interested in research, engineering, software development, or meaningful technical collaboration?
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-accent px-6 py-3 font-sans text-[13px] font-semibold text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.98]"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
