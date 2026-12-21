import { CERTIFICATE_CATEGORIES, DEFAULT_CERTIFICATES } from '../data/portfolioData';
import type { Certificate, PhotoSelection } from '../types/portfolio';

/**
 * Runtime guards for data restored from localStorage. They keep corrupt or
 * outdated entries from crashing the credential register.
 */
export function isCertificateRecord(value: unknown): value is Certificate {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;

  const stringsAreValid =
    typeof record.id === 'string' &&
    record.id.length > 0 &&
    typeof record.title === 'string' &&
    record.title.length > 0 &&
    typeof record.issuer === 'string' &&
    typeof record.issueDate === 'string' &&
    typeof record.expiryDate === 'string' &&
    typeof record.credentialId === 'string' &&
    typeof record.description === 'string' &&
    typeof record.verificationUrl === 'string';

  const optionalStringsAreValid =
    (record.assetUrl === undefined || typeof record.assetUrl === 'string') &&
    (record.previewUrl === undefined || typeof record.previewUrl === 'string') &&
    (record.assetType === undefined || record.assetType === 'pdf' || record.assetType === 'image');

  const arraysAreValid =
    Array.isArray(record.skills) &&
    record.skills.every((skill) => typeof skill === 'string') &&
    Array.isArray(record.previewNotes) &&
    record.previewNotes.every((note) => typeof note === 'string');

  return (
    stringsAreValid &&
    optionalStringsAreValid &&
    arraysAreValid &&
    typeof record.category === 'string' &&
    (CERTIFICATE_CATEGORIES as string[]).includes(record.category)
  );
}

export function isCertificateArray(value: unknown): value is Certificate[] {
  return Array.isArray(value) && value.every(isCertificateRecord);
}

/** Deep-enough copy so restored defaults never share array references with state. */
export function cloneDefaultCertificates(): Certificate[] {
  return DEFAULT_CERTIFICATES.map((certificate) => ({
    ...certificate,
    skills: [...certificate.skills],
    previewNotes: [...certificate.previewNotes],
  }));
}

export function createLocalCertificateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `local-${crypto.randomUUID()}`;
  }
  return `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function isPhotoSelection(value: unknown): value is PhotoSelection {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    (record.mode === 'preset' || record.mode === 'custom' || record.mode === 'local') &&
    typeof record.value === 'string'
  );
}
