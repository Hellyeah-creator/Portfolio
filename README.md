# Suyash Srivastava — Academic & Technical Portfolio

Personal academic and engineering portfolio of **Suyash Srivastava**, B.Tech Computer Science and Engineering undergraduate at **Vellore Institute of Technology (VIT), Chennai**.

**Live Site:** [https://portfolio.suyash1527.workers.dev/](https://portfolio.suyash1527.workers.dev/)

---

## Overview

This website presents two complementary sides of my work in computer science:

- **Academic & Research Inquiry:** Algorithms, theoretical computer science, computer systems, and software engineering research.
- **Software & Embedded Engineering:** Full-stack web platforms, developer tooling, mobile utilities, and low-power microcontroller systems.

Designed around a restrained **Ink & Paper Editorial** visual system (`Instrument Serif`, `Inter`, and `IBM Plex Mono`), the site prioritizes typographic clarity, structured case studies, fast navigation, and full keyboard and reduced-motion accessibility.

---

## Live Preview

- **Production URL:** [https://portfolio.suyash1527.workers.dev/](https://portfolio.suyash1527.workers.dev/)

---

## Key Features

- **Ink & Paper Editorial Design System:** Custom CSS design tokens (`src/styles/editorial.css`) with a warm woven-paper canvas, deep navy ink accents, hairline dividers, and responsive layouts across desktop, tablet, and mobile viewports.
- **Structured JSON Content Architecture:** All profile details, page copy, research interests, engineering case studies, experience records, credentials, and visibility flags live in `src/data/json/*.json` and are loaded through strictly typed TypeScript modules.
- **Two-Layer Visibility & Curation System:** Toggle entire routes/sections centrally in `src/data/json/siteConfig.json`, or promote individual entries to the homepage via `visible`, `featuredOnHome`, and `homeOrder`.
- **Interactive Engineering Case Studies:** Dynamic `/projects/:slug` views featuring a sticky collapsible section index, Previous/Next project navigation, and structured breakdowns covering problem statement, architecture, stack, implementation, and limitations.
- **Filterable Directories & Certificate Viewer:** Category filtering across Projects, Experience, and Credentials, alongside an accessible full-width modal for inspecting course and hackathon certificates and opening original PDFs.
- **Performance & Routing:** Route-level code splitting via `React.lazy` and `Suspense`, per-route SEO/Open Graph metadata updates, and zero backend dependencies.

---

## Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Editorial overview: hero, profile summary, quick facts, featured experience, selected projects, and research focus |
| `/research` | Research interests, scholarly record, and future research direction |
| `/projects` | Filterable engineering directory covering web, software, embedded, and academic projects |
| `/projects/:slug` | Structured engineering case study with sticky section navigation and repository/live links |
| `/experience` | Filterable timeline of industry internships and university teaching assistantships |
| `/credentials` | Verified courses, NPTEL top-performer records, and hackathon participation certificates |
| `/about` | Academic background, technical skills, ongoing learning, selected achievements, and resume callout |
| `/contact` | Direct contact channels with one-click email copy, phone, GitHub, LinkedIn, and affiliation |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19, TypeScript (strict mode) |
| **Build Tool** | Vite 6 |
| **Routing** | React Router 7 (route-level `React.lazy` code splitting) |
| **Motion** | Framer Motion (`<MotionConfig reducedMotion="user">`) |
| **Styling** | Custom Editorial CSS (`src/styles/editorial.css`) |
| **Content Layer** | Strictly typed JSON modules (`src/data/json/*.json`) |
| **Hosting** | Cloudflare Workers / Pages |

---

## Project Structure

```text
portfolio/
├── public/
│   ├── certificates/      # Verified certificate previews and PDFs
│   ├── documents/         # Compiled resume PDF
│   ├── profile/           # Portrait asset
│   ├── _headers           # Security and asset cache headers
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/        # Navbar, ProjectCard, ExperienceCard, PublicationCard, CertificateModal, Icons, etc.
│   ├── data/
│   │   ├── json/          # Single-source-of-truth JSON files (profile, pages, projects, research, experience, credentials, navigation, siteConfig)
│   │   └── *.ts           # Typed JSON loaders and visibility helpers
│   ├── hooks/             # Per-route document metadata hook
│   ├── layouts/           # Main application shell
│   ├── pages/             # Route-level lazy-loaded views
│   ├── styles/            # Ink & Paper editorial stylesheet (editorial.css)
│   ├── types/             # Shared TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Local Development

### Prerequisites

- Node.js `v18+` (LTS recommended)
- npm `v9+`

### Run Locally

```bash
git clone https://github.com/SuyashSrivastava1/Portfolio.git
cd Portfolio
npm install
npm run dev
```

### Type-Check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Content & Visibility Architecture

All site content is decoupled from UI components inside `src/data/json/`:

- **`siteConfig.json`** — Controls route-level tab visibility (`tabs`), homepage section visibility (`homeSections`), feature toggles (`features`), and base site URL (`site.baseUrl`). Disabling a tab automatically removes it from navigation, hides dependent homepage sections, and redirects direct visits to the 404 view.
- **`profile.json` & `pages.json`** — Personal metadata, bio, skills, links, headings, labels, and per-page SEO metadata.
- **`projects.json`, `experience.json`, `research.json`, `credentials.json`** — Domain entries supporting `visible`, `featuredOnHome`, and `homeOrder` flags for effortless curation.

---

## Deployment

The site builds to a static bundle in `dist/` (`npm run build`) and is deployed live at [https://portfolio.suyash1527.workers.dev/](https://portfolio.suyash1527.workers.dev/).

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Security headers:** Configured via `public/_headers`

---

## Credits

Special thanks to the following contributors for their help with the UI design and direction:

- **Janvi Bhardwaj** — [@janvib198-cell](https://github.com/janvib198-cell)
- **Rithik SV** — [@leinhabersv-bit](https://github.com/leinhabersv-bit)

---

## Connect

- **Portfolio:** [https://portfolio.suyash1527.workers.dev/](https://portfolio.suyash1527.workers.dev/)
- **GitHub:** [github.com/SuyashSrivastava1](https://github.com/SuyashSrivastava1)
- **LinkedIn:** [linkedin.com/in/suyash-srivastava-00398b2b9](https://www.linkedin.com/in/suyash-srivastava-00398b2b9)
- **Email:** [suyash1527@gmail.com](mailto:suyash1527@gmail.com)
