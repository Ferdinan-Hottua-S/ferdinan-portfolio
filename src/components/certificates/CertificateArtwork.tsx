import { BadgeCheck } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { cn, formatCredentialDate, getCertificateStyle } from '../../lib/presentation';
import type { Certificate, CertificateCategory } from '../../types/portfolio';

interface CertificateArtworkProps {
  certificate: Certificate;
  className?: string;
}

const ENGRAVING_PATTERN = [
  'radial-gradient(circle at 100% 0%, rgba(2,132,199,0.12) 0%, rgba(2,132,199,0) 42%)',
  'radial-gradient(circle at 0% 100%, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0) 40%)',
  'repeating-radial-gradient(circle at 108% -8%, rgba(2,132,199,0.10) 0 1px, transparent 1px 11px)',
  'repeating-radial-gradient(circle at -8% 108%, rgba(15,23,42,0.07) 0 1px, transparent 1px 13px)',
].join(', ');

const ARTWORK_COPY: Record<CertificateCategory, { heading: string; action: string }> = {
  'Competition & Achievement': {
    heading: 'Certificate of Achievement',
    action: 'has been recognised',
  },
  'Programming & Training': {
    heading: 'Certificate of Completion',
    action: 'has successfully completed',
  },
  'AI & Digital Skills': {
    heading: 'Certificate of Completion',
    action: 'has successfully completed',
  },
  'Webinar & Seminar': {
    heading: 'Certificate of Participation',
    action: 'has participated in',
  },
};

/**
 * A self-contained certificate "paper" rendered in HTML for locally added
 * credentials that have no downloaded preview file. Everything scales from the
 * container width via container-query units (`cqw`).
 */
export function CertificateArtwork({ certificate, className }: CertificateArtworkProps) {
  const style = getCertificateStyle(certificate.category);
  const Icon = style.icon;
  const copy = ARTWORK_COPY[certificate.category] ?? {
    heading: 'Credential Record',
    action: 'has been awarded',
  };
  const issuer = certificate.issuer.trim() || 'Independent record';
  const dateLabel = certificate.issueDate.trim()
    ? formatCredentialDate(certificate.issueDate)
    : 'Date not stated';
  const idLabel = certificate.credentialId.trim() || 'Local record';

  return (
    <div
      role="img"
      aria-label={`Generated certificate artwork for ${certificate.title}${certificate.issuer ? `, issued by ${certificate.issuer}` : ''}`}
      className={cn(
        'cert-art relative aspect-[1.42/1] w-full select-none overflow-hidden rounded-2xl border border-silver-300 bg-white text-navy-900 shadow-card',
        className,
      )}
    >
      {/* Engraved security pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: ENGRAVING_PATTERN }}
      />

      {/* Watermark monogram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[30cqw] italic leading-none text-navy-900/[0.035]"
      >
        {PROFILE.initials}
      </div>

      {/* Top accent bar */}
      <div
        aria-hidden="true"
        className={cn('absolute inset-x-0 top-0 h-[max(4px,1cqw)] bg-gradient-to-r', style.accentBar)}
      />

      {/* Double silver rule frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[max(7px,1.9cqw)] rounded-[max(8px,2cqw)] border border-navy-900/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[max(11px,2.9cqw)] rounded-[max(6px,1.5cqw)] border border-silver-300/80"
      />

      {/* Artwork body */}
      <div className="cert-art__body relative flex h-full flex-col">
        {/* Issuer strip */}
        <div className="flex items-center justify-between gap-3 text-left">
          <div className="flex min-w-0 items-center gap-[2.2cqw]">
            <span
              className={cn(
                'cert-art__crest flex shrink-0 items-center justify-center rounded-[24%] border border-white/25 bg-gradient-to-br text-white shadow-[0_10px_24px_-14px_rgba(15,23,42,0.7)]',
                style.crest,
              )}
            >
              <Icon className="cert-art__icon" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="cert-art__tiny block font-mono font-medium uppercase tracking-[0.18em] text-navy-400">
                Issued by
              </span>
              <span className="cert-art__issuer mt-[0.4cqw] block truncate font-bold tracking-[-0.01em] text-navy-900">
                {issuer}
              </span>
            </span>
          </div>

          <span className="cert-art__label inline-flex shrink-0 items-center gap-[1cqw] rounded-full border border-silver-300 bg-white/85 px-[2.4cqw] py-[1.1cqw] font-mono font-semibold uppercase text-cobalt-700">
            <BadgeCheck className="h-[1.6em] w-[1.6em]" aria-hidden="true" />
            Record
          </span>
        </div>

        {/* Central citation */}
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center py-[1.6cqw] text-center">
          <div className="flex items-center gap-[2cqw]">
            <span aria-hidden="true" className="h-px w-[7cqw] bg-gradient-to-r from-transparent to-silver-400" />
            <span className="cert-art__label font-mono font-semibold uppercase text-cobalt-700">
              {copy.heading}
            </span>
            <span aria-hidden="true" className="h-px w-[7cqw] bg-gradient-to-l from-transparent to-silver-400" />
          </div>

          <p className="cert-art__tiny mt-[2.4cqw] font-mono font-medium uppercase text-navy-400">
            This is to certify that
          </p>

          <p className="cert-art__name mt-[1.4cqw] font-display italic tracking-[-0.012em] text-navy-900">
            {PROFILE.name}
          </p>

          <div aria-hidden="true" className="mt-[2.2cqw] flex items-center gap-[1.6cqw]">
            <span className="h-px w-[9cqw] bg-silver-300" />
            <span className="h-[1.3cqw] w-[1.3cqw] rotate-45 bg-cobalt-600" />
            <span className="h-px w-[9cqw] bg-silver-300" />
          </div>

          <p className="cert-art__action mt-[2.2cqw] font-mono font-medium uppercase text-navy-500">
            {copy.action}
          </p>

          <p className="cert-art__title mt-[1.4cqw] line-clamp-3 max-w-[88%] text-balance font-bold tracking-[-0.022em] text-navy-900">
            {certificate.title}
          </p>
        </div>

        {/* Attestation strip */}
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-[2cqw]">
          <div className="min-w-0 text-left">
            <p className="cert-art__signature truncate pb-[0.8cqw] font-display italic text-navy-800">
              {PROFILE.name}
            </p>
            <div className="border-t border-navy-300/80 pt-[1.2cqw]">
              <p className="cert-art__tiny truncate font-mono font-medium uppercase text-navy-400">
                Credential holder
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className={cn(
              'cert-art__seal relative flex shrink-0 items-center justify-center rounded-full border-[length:max(2px,0.45cqw)] border-white bg-gradient-to-br shadow-[0_14px_30px_-14px_rgba(15,23,42,0.55)] ring-1 ring-navy-900/15',
              style.crest,
            )}
          >
            <span className="absolute inset-[9%] rounded-full border border-white/40" />
            <span className="absolute inset-[18%] rounded-full border border-dashed border-white/35" />
            <Icon className="cert-art__icon relative text-white" />
          </div>

          <div className="min-w-0 text-right">
            <p className="cert-art__meta pb-[0.8cqw] font-semibold text-navy-800">{dateLabel}</p>
            <div className="border-t border-navy-300/80 pt-[1.2cqw]">
              <p className="cert-art__tiny truncate font-mono font-medium uppercase text-navy-400">
                {idLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
