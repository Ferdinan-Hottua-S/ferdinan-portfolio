/* -------------------------------------------------------------------------- */
/*  Shared domain types — everything rendered by the portfolio is driven       */
/*  from `src/data/portfolioData.ts` and validated by these interfaces.        */
/* -------------------------------------------------------------------------- */

export type CertificateCategory =
  | 'Competition & Achievement'
  | 'Programming & Training'
  | 'AI & Digital Skills'
  | 'Webinar & Seminar';

export type ProjectCategory = 'IoT & Automation' | 'Web & UI/UX';

export type FilterValue<T extends string> = 'All' | T;

export type PersonalIconKey = 'cake' | 'flag' | 'map-pin' | 'languages' | 'mail' | 'globe';

export type SocialIconKey = 'linkedin' | 'mail' | 'globe';

export type CompetencyIconKey = 'code' | 'layout' | 'palette' | 'cpu';

export type ProjectIconKey = 'iot' | 'web';

export type CompetencyLevel = 'Proficient' | 'Developing' | 'Foundational';

export interface PhotoPreset {
  id: string;
  label: string;
  /** Remote URL or path relative to /public. */
  url: string;
  alt: string;
}

export interface SocialChannel {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: SocialIconKey;
}

export interface ProfileStat {
  value: string;
  label: string;
}

export interface PersonalParticular {
  label: string;
  value: string;
  icon: PersonalIconKey;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  discipline: string;
  availability: string;
  location: string;
  email: string;
  executiveSummary: string;
  biography: string[];
  photoPresets: PhotoPreset[];
  stats: ProfileStat[];
  particularities: PersonalParticular[];
  socials: SocialChannel[];
  /** Local, downloadable CV asset shipped with the site. */
  cvUrl: string;
  /** Original Google Drive copy kept as a fallback / reference source. */
  cvDriveUrl: string;
  linkedinUrl: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  concentration: string;
  institution: string;
  location?: string;
  period: string;
  gpa?: string;
  distinction?: string;
  /** Plain-language program focus note shown when present. */
  description?: string;
}

export interface CompetencyGroup {
  id: string;
  title: string;
  description: string;
  icon: CompetencyIconKey;
  level: CompetencyLevel;
  /** 0–100, used for the visual proficiency meter. Self-assessed. */
  proficiency: number;
  skills: string[];
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  entryType: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  focusAreas: string[];
  current: boolean;
  link?: {
    label: string;
    href: string;
  };
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  /** e.g. "Featured Project", "UI/UX & Web Project". */
  projectType: string;
  category: ProjectCategory;
  year?: string;
  role: string;
  icon: ProjectIconKey;
  summary: string;
  context: string;
  highlights: string[];
  outcome?: string;
  /** Focus areas, methods, and tools — not necessarily a software stack. */
  tags: string[];
  links: ProjectLink[];
  featured: boolean;
}

export interface CertificateAsset {
  storage: 'local' | 'remote';
  url: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  category: CertificateCategory;
  description: string;
  skills: string[];
  previewNotes: string[];
  verificationUrl: string;
  /** Downloaded original file (PDF or image) served from /public. */
  assetUrl?: string;
  /** Rendered page-1 image used for card and spotlight previews. */
  previewUrl?: string;
  /** Local file format; defaults to the preview image when omitted. */
  assetType?: 'pdf' | 'image';
  /** True for credentials created or edited in the browser and stored in localStorage. */
  isCustom?: boolean;
}

/** Shape used by the add/edit credential form. */
export interface CertificateFormData {
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  category: CertificateCategory;
  description: string;
  skills: string[];
  previewNotes: string[];
  verificationUrl: string;
}

export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export type PhotoMode = 'preset' | 'custom' | 'local';

export interface PhotoSelection {
  mode: PhotoMode;
  /** Preset id, or the full data/remote URL for custom/local modes. */
  value: string;
}
