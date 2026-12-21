# Ferdinan Hottua Sinaga — Biography & Portfolio

A refined personal biography and portfolio web application for **Ferdinan Hottua Sinaga** — Logical Programming, Junior Developer & AI Prompting Enthusiast based in Bandung, West Java, Indonesia. Built with **React 18**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

The visual system uses crisp white and warm cream surfaces, subtle low-opacity sky-blue mesh gradients, deep cobalt / steel navy accents, and silver hairline borders on every card, badge, frame, and interactive container. All iconography comes from `lucide-react` — there are no emojis in the interface or data.

---

## Profile & content

- **Profile:** Ferdinan Hottua Sinaga · Bandung, West Java, Indonesia · born Bandung, 24 November 2008 · Indonesian.
- **Focus:** Logical Programming · Junior Web Development · UI/UX · AI Prompting · Applied IoT.
- **Education:** Software Engineering (Rekayasa Perangkat Lunak / PPLG) at **SMK Yadika Soreang**, 2024–present, plus a 6-month **NEXT IT Industry Class Program**.
- **Experience & milestones:** NEXT IT Industry Class Program (6 months), tokoweb.co Internship (4 months), FUSE POLMAN 2025 1st Place & Finalist (UI/UX), and JHIC 2026 Quarter Finalist (Web Development).
- **Projects:** **IoT SAGA — Smart Automated Gathering Area** (Featured Project, team leader) and **ZMind Web Project** (team leader, 1st Place UI/UX at FUSE POLMAN 2025).
- **Certificates register:** six default records across `Competition & Achievement`, `Programming & Training`, `AI & Digital Skills`, and `Webinar & Seminar`.
- **Contact:** `ferdinanhottua24@gmail.com` · [LinkedIn](https://www.linkedin.com/in/ferdinan-hottua-sinaga-b7828140b).

### Local assets

All profile, CV, and certificate files are downloaded locally and served from `public/assets/`:

| Asset | Local path |
| --- | --- |
| Profile portrait | `/assets/profile/ferdinan-profile.jpg` (1200×1805 JPEG, optimised from the original PNG) |
| Bilingual CV PDF | `/assets/cv/Ferdinan-Hottua-Sinaga-CV.pdf` |
| Certificate PDFs | `/assets/certificates/*.pdf` (6 files) |
| Certificate page-1 previews | `/assets/certificates/*-preview.png` (6 PNGs rendered from the PDFs) |

The original Google Drive links are kept as **View Original** verification links in each certificate's Spotlight modal. The CV's Google Drive link is retained in `PROFILE.cvDriveUrl` as a reference fallback; the UI links directly to the local PDF.

---

## Highlights

| Area | What is implemented |
| --- | --- |
| **Hero profile** | Silver-framed portrait card with spring-damped 3D tilt, moving glare, hover border response, staggered typography reveals, a photo dock (local upload with downscaling or custom URL), Download CV button, and a stat strip built from real milestones. |
| **Scroll choreography** | `useScroll` / `useTransform` parallax on the hero ambient mesh and grid, a spring-smoothed reading progress bar, and a scroll-spy driving the active nav pill. |
| **Certificates Register** | Category pills with a Framer Motion `layoutId` sliding indicator, dynamic category counts, `AnimatePresence` grid transitions, and a **Spotlight Inspection Modal** with a zoomable page-1 preview stage (100%–250%), optional metadata, inspection notes, copyable credential ID when present, local PDF / original Drive links, and edit/delete. |
| **Local persistence** | Add, edit, delete, and restore certificate entries; the register is stored in `localStorage` under Ferdinan-specific keys and validated at runtime. Custom entries without a preview file fall back to generated category artwork. |
| **Experience timeline** | Vertical rail with expandable entries showing only the fields each record actually has: type, period, summary, highlights, focus areas, and an optional related certificate link. |
| **Project matrix** | Filterable project cards (`IoT & Automation`, `Web & UI/UX`) with animated layout transitions; each opens a spring modal with context, highlights, optional outcome, focus areas/tools, and external links. |
| **Formal biography** | Executive summary, three biography paragraphs, personal particulars (place/date of birth, nationality, domicile, languages, email, LinkedIn), and education/training entries. |
| **Accessibility & motion** | `MotionConfig reducedMotion="user"`, CSS reduced-motion fallback, semantic landmarks, skip link, focus-visible rings, focus trapping, focus restoration, Escape-to-close, and `aria-expanded` / `aria-pressed` states. |
| **Print / PDF** | A dedicated print-only CV (`PrintCV`) revealed by `@media print`; clicking **Print CV** gives a clean A4 document with the profile summary, particulars, education, experience, skills, projects, and current certificate register. |

---

## Getting started

```bash
npm install
npm run dev
```

Vite serves the app at **http://localhost:5173**.

> On Windows PowerShell machines with a restricted execution policy, run `npm.cmd install` and `npm.cmd run dev` instead.

Other scripts:

```bash
npm run build      # type-check and produce a production build in dist/
npm run preview    # preview the production build locally
npm run typecheck  # strict TypeScript check only
```

---

## Folder structure

```text
.
├── index.html                       # Document shell, Ferdinan metadata, Google Fonts
├── package.json
├── postcss.config.js
├── tailwind.config.ts               # Palette, fonts, shadows, mesh backgrounds, keyframes
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   ├── favicon.svg                  # FS monogram favicon
│   └── assets/
│       ├── profile/ferdinan-profile.jpg
│       ├── cv/Ferdinan-Hottua-Sinaga-CV.pdf
│       └── certificates/            # 6 PDFs + 6 page-1 preview PNGs
└── src/
    ├── main.tsx                     # React entry point
    ├── App.tsx                      # MotionConfig, section composition, persisted state
    ├── index.css                    # Tailwind layers, silver utilities, print CSS
    ├── types/
    │   └── portfolio.ts             # Strict interfaces for every content type
    ├── data/
    │   └── portfolioData.ts         # Single source of truth for all portfolio content
    ├── hooks/
    │   ├── useActiveSection.ts      # rAF-throttled scroll-spy
    │   └── usePersistentState.ts    # Guarded localStorage state hook
    ├── lib/
    │   ├── certificates.ts          # Runtime guards, default cloning, ID generation
    │   ├── clipboard.ts             # Clipboard API with legacy fallback
    │   ├── image.ts                 # Local image downscaling for localStorage
    │   └── presentation.ts          # Icon maps, category styles, date & expiry helpers
    └── components/
        ├── Header.tsx               # Glass header, active nav pill, mobile menu
        ├── ScrollProgress.tsx       # Top-edge reading progress bar
        ├── Hero.tsx                 # Profile hero, tilt portrait, photo dock, stats
        ├── ProfileSection.tsx       # Biography, personal particulars, education
        ├── ExpertiseSection.tsx     # Self-assessed skill focus areas and meters
        ├── ExperienceSection.tsx    # Timeline and expandable detail panels
        ├── ProjectsSection.tsx      # Filterable project matrix
        ├── ProjectModal.tsx         # Project detail modal
        ├── CertificatesSection.tsx  # Register, filters, add/edit/delete/reset flows
        ├── ContactSection.tsx       # Contact panel, CV download, print, footer
        ├── PrintCV.tsx              # Print-only A4 CV
        ├── certificates/
        │   ├── CertificateArtwork.tsx        # Fallback generated certificate paper
        │   ├── CertificateCard.tsx           # Register grid card with real preview
        │   ├── CertificateSpotlightModal.tsx # Zoomable preview stage + management
        │   └── CertificateFormModal.tsx      # Add/edit form with optional fields
        └── ui/
            ├── Button.tsx           # Variants and sizes, forwardRef
            ├── FilterPills.tsx      # Sliding layoutId filter pills
            ├── Modal.tsx            # Accessible portal modal with focus trap
            ├── Reveal.tsx           # Scroll-triggered entrance
            └── SectionHeading.tsx   # Numbered section header
```

---

## Customising the content

Everything editable lives in **`src/data/portfolioData.ts`**, typed by **`src/types/portfolio.ts`**.

| Export | Purpose |
| --- | --- |
| `PROFILE` | Name, title, availability, executive summary, biography paragraphs, photo preset, stats, personal particulars, social channels, and CV URLs. |
| `NAV_ITEMS` | Header navigation and scroll-spy section ids. |
| `EDUCATION` | School and industry-class training entries shown in the biography and print CV. |
| `COMPETENCIES` | Four self-assessed focus areas with confidence values (`0–100`) and skill tags. |
| `EXPERIENCE` | Industry class, internship, and competition milestones with highlights, focus areas, and optional links. |
| `PROJECTS` / `PROJECT_CATEGORIES` | Projects and their filter categories. |
| `DEFAULT_CERTIFICATES` / `CERTIFICATE_CATEGORIES` / `CERTIFICATE_FILTERS` | Seeded credential register with local PDF/preview paths and Drive verification links. |
| `STORAGE_KEYS` | `localStorage` keys (`ferdinan-portfolio:certificates:v1`, `ferdinan-portfolio:photo:v1`). |

### Replacing the portrait

- The default portrait is the local file `/assets/profile/ferdinan-profile.jpg` listed in `PROFILE.photoPresets`. Replace that file (or point the preset to another path/URL) to change the default.
- Visitors can also switch to a **local upload** (resized to a 1200 px JPEG data URL) or a **custom URL** directly from the photo dock. The last selection is restored from `localStorage`.
- If an image URL fails to load, the card shows an FS monogram fallback instead of breaking.

### Managing certificates

- **Add credential** opens a validated form. Only the title, category, and description are required; issuer, dates, credential ID, skills, notes, and verification URL are optional and hidden wherever no value exists.
- Clicking any card opens **Spotlight Inspection**, where you can zoom the real page-1 preview, copy the credential ID when present, open the local PDF, follow **View Original** to the Drive source, edit the entry, or delete it after an inline confirmation.
- **Restore defaults** (shown whenever the register differs from the seed data) returns to the curated set of six certificates.
- Stored data is checked against runtime guards; invalid or legacy data falls back to defaults safely. Because storage keys are namespaced to Ferdinan, older data from other personas is ignored.

### Print / PDF export

Use **Print CV** in the contact panel (or call `window.print()`). The page swaps `#app-shell` for `#print-cv` via `@media print`, rendering an A4-formatted CV with the profile summary, personal particulars, education, experience, skills, projects, and the current certificate register. Choose "Save as PDF" in the browser print dialog.

---

## Design tokens

Defined in `tailwind.config.ts` and `src/index.css`:

- **Surfaces:** `#FFFFFF` (paper), `#FAF8F5` (cream), with sky-blue radial meshes at `rgba(56, 189, 248, 0.11)` → `rgba(14, 165, 233, 0.05)`.
- **Primary / CTA:** `navy-900 #0F172A`; interactive accents and focus rings `cobalt-700 #0369A1` / `cobalt-600 #0284C7`; light accent `cobalt-400 #38BDF8`.
- **Silver borders:** `silver-300 #CBD5E1` and `silver-200 #E2E8F0`, sharpening to cobalt on hover/focus.
- **Typography:** Plus Jakarta Sans (interface), Instrument Serif (editorial italic accents), JetBrains Mono (labels, IDs, metadata).
- **No orange** is used in the UI palette; expired states use a restrained red outline only. Certificate previews are unmodified source images and therefore retain their original document colours.

---

## Data & asset notes

- Biography, education, experience, projects, and certificate metadata are based on Ferdinan Hottua Sinaga's provided CV and downloaded certificate files. Fields not evidenced by a document are left blank rather than invented.
- Certificate previews are 1600 px-wide page-1 renders (`*-preview.png`) generated from the downloaded PDFs; the PDFs remain the primary "Open PDF" downloads.
- Downloading and localising every asset means the site does not depend on third-party image hosts at runtime.
