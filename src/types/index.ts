export type TabKey =
  | 'research'
  | 'projects'
  | 'experience'
  | 'credentials'
  | 'about'
  | 'contact';

export interface SiteConfig {
  site: {
    baseUrl: string;
  };
  tabs: Record<TabKey, boolean>;
  homeSections: {
    showIntroduction: boolean;
    showResearchInterests: boolean;
    showFeaturedProjects: boolean;
    showResearchSnapshot: boolean;
    showExperienceSnapshot: boolean;
    showCurrentlyExploring: boolean;
    showContactCta: boolean;
  };
  features: {
    showProfilePhoto: boolean;
    showResumeButton: boolean;
    showCgpa: boolean;
  };
}

export interface VisibilityFlags {
  visible: boolean;
  featuredOnHome: boolean;
  homeOrder?: number | null;
}

export interface NavItem {
  label: string;
  path: string;
  tabKey?: TabKey;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CurrentlyExploringItem {
  topic: string;
  note: string;
}

export interface BeyondAcademicItem {
  title: string;
  description: string;
}

export interface HomeFactItem {
  label: string;
  value: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  introLabel: string;
  affiliation: string;
  degree: string;
  location: string;
  hometown: string;
  cgpa: string;
  tagline: string;
  heroDeck: {
    prefix: string;
    emphasis: string;
  };
  supportingSentence: string;
  heroDescription: string;
  introductionTitle: string;
  introductionParagraphs: string[];
  academicFocusSummary: string;
  contactProfileSubtitle: string;
  homeFacts: HomeFactItem[];
  email: string;
  phone?: string | null;
  github: string;
  linkedin: string;
  googleScholar?: string | null;
  orcid?: string | null;
  resumePath: string;
  resumeAvailable: boolean;
  photoUrl?: string | null;
  currentlyExploring: CurrentlyExploringItem[];
  skillGroups: SkillGroup[];
  beyondAcademics: BeyondAcademicItem[];
}

export interface ResearchInterest extends VisibilityFlags {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export type PublicationStatus =
  | 'Published'
  | 'Accepted'
  | 'Under Review'
  | 'In Preparation';

export interface Publication extends VisibilityFlags {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi?: string | null;
  status: PublicationStatus;
  abstract: string;
  pdfUrl?: string | null;
  officialUrl?: string | null;
}

export interface ResearchExperience extends VisibilityFlags {
  id: string;
  topic: string;
  problemInvestigated: string;
  motivation: string;
  methodology: string;
  tools: string[];
  individualContribution: string;
  currentStatus: string;
  supervisorOrCollaborators?: string | null;
}

export interface ResearchData {
  interests: ResearchInterest[];
  publications: Publication[];
  experiences: ResearchExperience[];
  futureResearchDirection: string;
}

export type ProjectCategory =
  | 'Software Development'
  | 'Web Development'
  | 'Embedded Systems'
  | 'Research'
  | 'Academic Projects';

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  motivation: string;
  solution: string;
  architecture: string;
  architectureDiagram?: string | null;
  technologyStack: string[];
  individualContribution: string;
  implementation: string;
  resultsAndLimitations: string;
  links: {
    github?: string | null;
    liveDemo?: string | null;
    documentation?: string | null;
    relatedResearch?: string | null;
  };
}

export interface Project extends VisibilityFlags {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  techTags: string[];
  timeframe: string;
  thumbnailUrl?: string | null;
  githubUrl?: string | null;
  liveDemoUrl?: string | null;
  statusNote?: string | null;
  caseStudy: ProjectCaseStudy;
}

export type ExperienceType = 'Internship' | 'Teaching' | 'Leadership' | 'Other';

export interface ExperienceItem extends VisibilityFlags {
  id: string;
  type: ExperienceType;
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  statusNote?: string | null;
  courseCode?: string | null;
  courseTitle?: string | null;
  term?: string | null;
  summary: string;
  responsibilities: string[];
  technologies?: string[];
}

export type CredentialCategory =
  | 'Programming'
  | 'Computer Science'
  | 'AI and Data Science'
  | 'Embedded Systems'
  | 'Research'
  | 'Entrepreneurship and Business'
  | 'Workshops and Training'
  | 'Other';

export type CredentialType =
  | 'Professional Certification'
  | 'Online Course'
  | 'University Course'
  | 'Workshop'
  | 'Training Programme'
  | 'Participation Certificate';

export interface CredentialRecognition {
  badge?: string | null;
  score?: string | null;
  rank?: string | null;
  cohortDetail?: string | null;
  featuredAchievement?: boolean;
}

export interface CredentialItem extends VisibilityFlags {
  id: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  type: CredentialType;
  completionDate: string;
  sortDate: string;
  credentialId?: string | null;
  verificationUrl?: string | null;
  imageUrl?: string | null;
  pdfUrl?: string | null;
  description: string;
  isTemplate?: boolean;
  recognition?: CredentialRecognition | null;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface PageHeaderCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface PagesContent {
  common: {
    resumeViewLabel: string;
    resumeComingSoonLabel: string;
    resumeUnavailableHint: string;
    portraitPlaceholderLabel: string;
    portraitPlaceholderHint: string;
  };
  footer: {
    builtWith: string;
  };
  home: {
    meta: PageMeta;
    aboutEyebrow: string;
    primaryCtaLabels: {
      projects: string;
      research: string;
      about: string;
    };
    aboutCtas: {
      profileTitle: string;
      profileSubtitle: string;
      credentialsTitle: string;
      credentialsSubtitle: string;
    };
    researchInterests: {
      eyebrow: string;
      title: string;
      description: string;
      actionLabel: string;
    };
    featuredProjects: {
      eyebrow: string;
      title: string;
      description: string;
      actionLabel: string;
    };
    researchSnapshot: {
      eyebrow: string;
      title: string;
      emptySummary: string;
      verifiedCountSuffix: string;
      actionLabel: string;
    };
    experienceSnapshot: {
      eyebrow: string;
      title: string;
      actionLabel: string;
    };
    currentlyExploring: {
      eyebrow: string;
      title: string;
      description: string;
    };
    contactCta: {
      title: string;
      description: string;
      emailLabel: string;
      linkedinLabel: string;
      githubLabel: string;
    };
  };
  research: {
    meta: PageMeta;
    header: PageHeaderCopy;
    interestsSection: {
      eyebrow: string;
      title: string;
      description: string;
    };
    publicationsSection: {
      eyebrow: string;
      title: string;
      emptyNote: string;
      emptyLine2: string;
    };
    experienceSection: {
      eyebrow: string;
      title: string;
    };
    futureSection: {
      eyebrow: string;
      title: string;
    };
  };
  projects: {
    meta: PageMeta;
    header: PageHeaderCopy;
    categories: Array<'All' | ProjectCategory>;
    emptyPrefix: string;
    emptyTitle: string;
    emptyHint: string;
    resetFiltersLabel: string;
    actionLabels: {
      readCaseStudy: string;
      repository: string;
      liveSite: string;
    };
  };
  projectDetails: {
    backLabel: string;
    dateLabel: string;
    viewRepoLabel: string;
    visitLiveLabel: string;
    indexSummaryLabel: string;
    readFullRepoLabel: string;
    openLiveLabel: string;
    backBottomLabel: string;
    prevProjectLabel: string;
    nextProjectLabel: string;
    notFoundMeta: PageMeta;
    sectionTitles: {
      overview: string;
      problemStatement: string;
      motivation: string;
      solution: string;
      architecture: string;
      technologyStack: string;
      individualContribution: string;
      implementation: string;
      resultsAndLimitations: string;
      links: string;
    };
  };
  experience: {
    meta: PageMeta;
    header: PageHeaderCopy;
    sectionEyebrow: string;
    sectionTitle: string;
    types: Array<'All' | ExperienceType>;
    emptyPrefix: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  credentials: {
    meta: PageMeta;
    header: PageHeaderCopy;
    categories: Array<'All' | CredentialCategory>;
    emptyNote: string;
    previewShowLabel: string;
    previewHideLabel: string;
    sortNewestLabel: string;
    sortOldestLabel: string;
    emptyCategoryPrefix: string;
    modalTemplateNotice: string;
    viewCertificateLabel: string;
    archiveLinkLabel: string;
  };
  about: {
    meta: PageMeta;
    header: PageHeaderCopy;
    educationSection: {
      eyebrow: string;
      title: string;
    };
    locationSection: {
      eyebrow: string;
      title: string;
    };
    skillsSection: {
      eyebrow: string;
      title: string;
      description: string;
      toolkitLabel: string;
    };
    beyondAcademicsSection: {
      eyebrow: string;
      title: string;
    };
    achievementsSection: {
      eyebrow: string;
      title: string;
    };
    resumeCallout: {
      kicker: string;
      title: string;
      description: string;
      detail: string;
    };
  };
  contact: {
    meta: PageMeta;
    header: PageHeaderCopy;
    channelsSection: {
      eyebrow: string;
      title: string;
    };
    affiliationSection: {
      eyebrow: string;
    };
    labels: {
      email: string;
      emailHint: string;
      phone: string;
      phoneHint: string;
      github: string;
      githubTitle: string;
      linkedin: string;
      linkedinTitle: string;
      linkedinHint: string;
      googleScholar: string;
      orcid: string;
      googleScholarText: string;
      orcidText: string;
      copyTitle: string;
      copiedMessage: string;
      copyErrorMessage: string;
    };
  };
  notFound: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    homeButtonLabel: string;
    projectsButtonLabel: string;
  };
}
