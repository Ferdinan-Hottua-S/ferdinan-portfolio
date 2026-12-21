import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Clock, FileText, HardDrive, Image as ImageIcon } from 'lucide-react';
import { cn, formatCredentialDate, getCertificateStyle, isExpired } from '../../lib/presentation';
import type { Certificate } from '../../types/portfolio';
import { CertificateArtwork } from './CertificateArtwork';

interface CertificateCardProps {
  certificate: Certificate;
  onInspect: (id: string) => void;
}

/**
 * Grid entry for the credential register. The whole card is a single button
 * so it is reachable with one Tab stop, and it participates in Framer Motion
 * layout animations when filters change. Real preview files from /public are
 * shown above the record; locally added entries fall back to generated artwork.
 */
export function CertificateCard({ certificate, onInspect }: CertificateCardProps) {
  const style = getCertificateStyle(certificate.category);
  const Icon = style.icon;
  const hasDateExpiry = /^\d{4}-\d{2}-\d{2}$/.test(certificate.expiryDate);
  const expired = hasDateExpiry && isExpired(certificate.expiryDate);
  const hasPreview = Boolean(certificate.previewUrl);
  const hasPdf = certificate.assetType === 'pdf' && Boolean(certificate.assetUrl);
  const hasCredentialId = certificate.credentialId.trim().length > 0;
  const hasIssueDate = certificate.issueDate.trim().length > 0;
  const issuerLine = certificate.issuer.trim() || 'Credential record';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 8 }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
        layout: { type: 'spring', stiffness: 320, damping: 32 },
      }}
      className="card-silver card-silver-hover group relative flex h-full flex-col overflow-hidden hover:-translate-y-1"
    >
      <span
        aria-hidden="true"
        className={cn('absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r', style.accentBar)}
      />

      <button
        type="button"
        onClick={() => onInspect(certificate.id)}
        aria-label={`Inspect credential: ${certificate.title}${certificate.issuer ? `, issued by ${certificate.issuer}` : ''}`}
        className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt-600"
      >
        {/* Asset preview */}
        <span className="relative block aspect-[1.42/1] w-full overflow-hidden border-b border-silver-200 bg-white">
          {hasPreview ? (
            <>
              <img
                src={certificate.previewUrl}
                alt={`Preview of ${certificate.title}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-silver-300 bg-white/90 px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.1em] text-navy-600 shadow-silver backdrop-blur-sm">
                {hasPdf ? (
                  <FileText className="h-3 w-3 text-cobalt-700" aria-hidden="true" />
                ) : (
                  <ImageIcon className="h-3 w-3 text-cobalt-700" aria-hidden="true" />
                )}
                {hasPdf ? 'PDF · Page 1' : 'Image preview'}
              </span>
            </>
          ) : hasPdf ? (
            <span className="mesh-panel flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cobalt-200 bg-white text-cobalt-700 shadow-silver">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[12.5px] font-semibold text-navy-800">PDF certificate</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-navy-400">
                Open to inspect
              </span>
            </span>
          ) : (
            <span className="pointer-events-none block w-full [container-type:inline-size]">
              <CertificateArtwork certificate={certificate} className="rounded-none border-0 shadow-none" />
            </span>
          )}
        </span>

        <span className="flex w-full flex-1 flex-col p-5 sm:p-6">
          <span className="flex w-full items-start justify-between gap-3">
            <span
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-silver transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105',
                style.iconTile,
              )}
            >
              <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
            </span>
            <span className="flex flex-col items-end gap-1.5">
              <span
                className={cn(
                  'inline-flex items-center rounded-full border px-2.5 py-1 text-right font-mono text-[8.5px] font-semibold uppercase leading-snug tracking-[0.1em]',
                  style.badge,
                )}
              >
                {certificate.category}
              </span>
              {expired ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-red-700">
                  <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                  Expired
                </span>
              ) : null}
            </span>
          </span>

          <span className="mt-4 flex w-full items-center justify-between gap-2">
            <span className="truncate font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-navy-400">
              {issuerLine}
            </span>
            {certificate.isCustom ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-silver-300 bg-cream px-1.5 py-0.5 font-mono text-[8.5px] font-medium uppercase tracking-[0.1em] text-navy-500">
                <HardDrive className="h-2.5 w-2.5" aria-hidden="true" />
                Local
              </span>
            ) : null}
          </span>

          <span className="mt-2 block text-balance text-[1.04rem] font-bold leading-[1.35] tracking-[-0.018em] text-navy-900 transition-colors duration-200 group-hover:text-cobalt-800">
            {certificate.title}
          </span>

          <span className="mt-2.5 line-clamp-2 block text-[13px] leading-[1.68] text-navy-600">
            {certificate.description}
          </span>

          {hasCredentialId ? (
            <span className="mt-5 flex w-full items-center justify-between gap-3 rounded-xl border border-silver-200 bg-cream/75 px-3.5 py-2.5">
              <span className="shrink-0 font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-navy-400">
                Credential ID
              </span>
              <span
                className="truncate font-mono text-[11px] font-semibold tracking-[0.01em] text-navy-700"
                title={certificate.credentialId}
              >
                {certificate.credentialId}
              </span>
            </span>
          ) : null}

          <span className="mt-auto block w-full pt-5">
            <span className="flex w-full items-center justify-between gap-3 border-t border-silver-200 pt-4">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-navy-500">
                <CalendarDays className="h-3.5 w-3.5 text-silver-500" aria-hidden="true" />
                {hasIssueDate ? `Issued ${formatCredentialDate(certificate.issueDate)}` : 'Credential record'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-navy-700 transition-colors group-hover:text-cobalt-700">
                Inspect
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-silver-300 bg-white transition-all duration-200 group-hover:border-cobalt-700 group-hover:bg-cobalt-700 group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </span>
          </span>
        </span>
      </button>
    </motion.article>
  );
}
