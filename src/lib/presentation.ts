import {
  Award,
  BrainCircuit,
  Cake,
  CircuitBoard,
  Code2,
  Cpu,
  Flag,
  Globe,
  Languages,
  LayoutTemplate,
  Linkedin,
  Mail,
  MapPin,
  MonitorSmartphone,
  Palette,
  Presentation,
  Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  CertificateCategory,
  CompetencyIconKey,
  PersonalIconKey,
  ProjectCategory,
  ProjectIconKey,
  SocialIconKey,
} from '../types/portfolio';

/** Small class-name joiner — keeps JSX readable without pulling in a dependency. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

/* ----------------------------- Date helpers ------------------------------ */

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Formats an ISO date as "18 Mar 2025"; leaves descriptive values untouched. */
export function formatCredentialDate(value: string): string {
  if (!ISO_DATE.test(value)) return value;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatCredentialDateLong(value: string): string {
  if (!ISO_DATE.test(value)) return value;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Indicates whether an ISO expiry date has already passed. */
export function isExpired(expiryDate: string, now: Date = new Date()): boolean {
  if (!ISO_DATE.test(expiryDate)) return false;
  const date = new Date(`${expiryDate}T23:59:59Z`);
  return date.getTime() < now.getTime();
}

/** Returns a short hostname for a URL, or an empty string for invalid input. */
export function safeHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/* --------------------------- Icon dictionaries --------------------------- */

export const PERSONAL_ICONS: Record<PersonalIconKey, LucideIcon> = {
  cake: Cake,
  flag: Flag,
  'map-pin': MapPin,
  languages: Languages,
  mail: Mail,
  globe: Globe,
};

export const SOCIAL_ICONS: Record<SocialIconKey, LucideIcon> = {
  linkedin: Linkedin,
  mail: Mail,
  globe: Globe,
};

export const COMPETENCY_ICONS: Record<CompetencyIconKey, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  palette: Palette,
  cpu: Cpu,
};

export const PROJECT_ICONS: Record<ProjectIconKey, LucideIcon> = {
  iot: CircuitBoard,
  web: MonitorSmartphone,
};

/* ------------------------ Certificate presentation ----------------------- */

export interface CategoryStyle {
  label: string;
  badge: string;
  iconTile: string;
  accentBar: string;
  icon: LucideIcon;
  /** Used on the certificate artwork for the issuer crest background. */
  crest: string;
}

export const CERTIFICATE_CATEGORY_STYLES: Record<CertificateCategory, CategoryStyle> = {
  'Competition & Achievement': {
    label: 'Competition & Achievement',
    badge: 'border-navy-900 bg-navy-900 text-white',
    iconTile: 'border-navy-900 bg-navy-900 text-white',
    accentBar: 'from-navy-900 to-cobalt-600',
    icon: Trophy,
    crest: 'from-navy-900 to-cobalt-700',
  },
  'Programming & Training': {
    label: 'Programming & Training',
    badge: 'border-cobalt-200 bg-cobalt-50 text-cobalt-700',
    iconTile: 'border-cobalt-200 bg-cobalt-50 text-cobalt-700',
    accentBar: 'from-cobalt-700 to-cobalt-400',
    icon: Code2,
    crest: 'from-cobalt-800 to-cobalt-500',
  },
  'AI & Digital Skills': {
    label: 'AI & Digital Skills',
    badge: 'border-cobalt-300 bg-cobalt-100 text-cobalt-900',
    iconTile: 'border-cobalt-300 bg-cobalt-100 text-cobalt-900',
    accentBar: 'from-cobalt-900 to-cobalt-600',
    icon: BrainCircuit,
    crest: 'from-cobalt-900 to-cobalt-600',
  },
  'Webinar & Seminar': {
    label: 'Webinar & Seminar',
    badge: 'border-silver-300 bg-white text-navy-700',
    iconTile: 'border-silver-300 bg-navy-50 text-navy-800',
    accentBar: 'from-silver-400 to-navy-300',
    icon: Presentation,
    crest: 'from-navy-800 to-silver-500',
  },
};

export const FALLBACK_CERTIFICATE_STYLE: CategoryStyle = {
  label: 'Credential',
  badge: 'border-silver-300 bg-navy-50 text-navy-700',
  iconTile: 'border-silver-300 bg-navy-50 text-navy-700',
  accentBar: 'from-navy-700 to-silver-400',
  icon: Award,
  crest: 'from-navy-800 to-cobalt-700',
};

export function getCertificateStyle(category: string): CategoryStyle {
  return (
    CERTIFICATE_CATEGORY_STYLES[category as CertificateCategory] ?? FALLBACK_CERTIFICATE_STYLE
  );
}

/* --------------------------- Project presentation ------------------------ */

export interface ProjectCategoryStyle {
  badge: string;
  iconTile: string;
  bar: string;
  icon: LucideIcon;
}

export const PROJECT_CATEGORY_STYLES: Record<ProjectCategory, ProjectCategoryStyle> = {
  'IoT & Automation': {
    badge: 'border-cobalt-200 bg-cobalt-50 text-cobalt-700',
    iconTile: 'border-cobalt-200 bg-cobalt-50 text-cobalt-700',
    bar: 'from-cobalt-700 to-cobalt-400',
    icon: CircuitBoard,
  },
  'Web & UI/UX': {
    badge: 'border-navy-200 bg-navy-50 text-navy-800',
    iconTile: 'border-navy-200 bg-navy-50 text-navy-800',
    bar: 'from-navy-900 to-cobalt-500',
    icon: MonitorSmartphone,
  },
};

export function getProjectCategoryStyle(category: string): ProjectCategoryStyle {
  return (
    PROJECT_CATEGORY_STYLES[category as ProjectCategory] ?? PROJECT_CATEGORY_STYLES['IoT & Automation']
  );
}
