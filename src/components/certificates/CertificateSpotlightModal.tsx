import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Building2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  HardDrive,
  ListChecks,
  Pencil,
  RotateCcw,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { copyTextToClipboard } from '../../lib/clipboard';
import {
  cn,
  formatCredentialDateLong,
  getCertificateStyle,
  isExpired,
  safeHostname,
} from '../../lib/presentation';
import type { Certificate } from '../../types/portfolio';
import { Button, buttonStyles } from '../ui/Button';
import { Modal, ModalCloseButton } from '../ui/Modal';
import { CertificateArtwork } from './CertificateArtwork';

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

interface CertificateSpotlightModalProps {
  open: boolean;
  certificate: Certificate | null;
  onClose: () => void;
  onEdit: (certificate: Certificate) => void;
  onDelete: (certificate: Certificate) => void;
}

/**
 * Signature "Spotlight Inspection" dialog. Renders a zoomable preview of the
 * credential's downloaded page-1 image (or generated artwork for local entries)
 * alongside the record, inspection notes, original-source link, and management
 * actions (copy ID when present, edit, delete).
 */
export function CertificateSpotlightModal({
  open,
  certificate,
  onClose,
  onEdit,
  onDelete,
}: CertificateSpotlightModalProps) {
  // Keep the last certificate around while the exit animation plays.
  const lastCertificateRef = useRef<Certificate | null>(null);
  if (certificate) lastCertificateRef.current = certificate;
  const shownCertificate = certificate ?? lastCertificateRef.current;

  return (
    <Modal
      open={open && Boolean(certificate) && Boolean(shownCertificate)}
      onClose={onClose}
      size="3xl"
      labelledBy="certificate-spotlight-title"
    >
      {shownCertificate ? (
        <SpotlightContent
          key={shownCertificate.id}
          certificate={shownCertificate}
          onClose={onClose}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ) : null}
    </Modal>
  );
}

interface SpotlightContentProps {
  certificate: Certificate;
  onClose: () => void;
  onEdit: (certificate: Certificate) => void;
  onDelete: (certificate: Certificate) => void;
}

type CopyState = 'idle' | 'copied' | 'error';

function SpotlightContent({ certificate, onClose, onEdit, onDelete }: SpotlightContentProps) {
  const style = getCertificateStyle(certificate.category);
  const Icon = style.icon;

  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const deleteButtonRef = useRef<HTMLButtonElement>(null);
  const confirmDeleteRef = useRef<HTMLButtonElement>(null);

  const hasExpiry = certificate.expiryDate.trim().length > 0;
  const hasIsoExpiry = /^\d{4}-\d{2}-\d{2}$/.test(certificate.expiryDate);
  const expired = hasIsoExpiry && isExpired(certificate.expiryDate);
  const statusLabel = expired ? 'Expired' : hasIsoExpiry ? 'Active' : certificate.expiryDate;
  const hasAssetUrl = /^(https?:\/\/|\/)/i.test(certificate.assetUrl?.trim() ?? '');
  const hasVerificationUrl = /^https?:\/\//i.test(certificate.verificationUrl.trim());
  const hasCredentialId = certificate.credentialId.trim().length > 0;
  const hasIssuer = certificate.issuer.trim().length > 0;
  const hasIssueDate = certificate.issueDate.trim().length > 0;
  const notes = certificate.previewNotes.filter((note) => note.trim().length > 0);

  const stageImageUrl =
    certificate.previewUrl?.trim() ||
    (certificate.assetType === 'image' ? certificate.assetUrl?.trim() ?? '' : '');
  const stagePdfUrl =
    !stageImageUrl && certificate.assetType === 'pdf' ? certificate.assetUrl?.trim() ?? '' : '';
  const isPdfPreview = Boolean(stageImageUrl) && certificate.assetType === 'pdf';

  const dateRows: Array<{ label: string; value: string }> = [];
  if (hasIssueDate) {
    dateRows.push({ label: 'Issue date', value: formatCredentialDateLong(certificate.issueDate) });
  }
  if (hasExpiry) {
    dateRows.push({ label: 'Valid through', value: formatCredentialDateLong(certificate.expiryDate) });
  }

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2600);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  useEffect(() => {
    if (confirmingDelete) confirmDeleteRef.current?.focus({ preventScroll: true });
  }, [confirmingDelete]);

  const handleCopy = async () => {
    const succeeded = await copyTextToClipboard(certificate.credentialId);
    setCopyState(succeeded ? 'copied' : 'error');
  };

  const zoomIn = () => setZoom((value) => Math.min(MAX_ZOOM, Number((value + ZOOM_STEP).toFixed(2))));
  const zoomOut = () => setZoom((value) => Math.max(MIN_ZOOM, Number((value - ZOOM_STEP).toFixed(2))));
  const resetZoom = () => setZoom(MIN_ZOOM);
  const zoomed = zoom > MIN_ZOOM + 0.001;

  return (
    <div className="flex min-h-0 flex-col">
      {/* Sticky header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-silver-200 bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-silver',
              style.iconTile,
            )}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-cobalt-700">
              Spotlight Inspection
            </p>
            <p className="mt-0.5 truncate text-[13px] font-semibold text-navy-700">
              {hasIssuer ? certificate.issuer : 'Credential record'}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {certificate.isCustom ? (
            <span className="hidden items-center gap-1.5 rounded-full border border-silver-300 bg-cream px-2.5 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-navy-500 sm:inline-flex">
              <HardDrive className="h-3 w-3" aria-hidden="true" />
              Local entry
            </span>
          ) : null}
          <ModalCloseButton autoFocus onClick={onClose} label="Close certificate inspection" />
        </div>
      </header>

      <div className="grid flex-1 grid-cols-1 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        {/* Inspection stage */}
        <div className="flex flex-col border-b border-silver-200 bg-cream/70 p-4 sm:p-6 md:border-b-0 md:border-r lg:p-7">
          <div
            role="group"
            aria-label="Certificate preview stage"
            className="relative flex h-[252px] items-center justify-center overflow-auto rounded-2xl border border-silver-300 bg-white scroll-slim sm:h-[370px] md:h-[390px] lg:h-[470px] xl:h-[510px]"
            style={{
              backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.38) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            <div
              className={cn(
                'flex min-h-full min-w-full p-2.5 sm:p-4',
                zoomed ? 'items-start justify-start' : 'items-center justify-center',
              )}
            >
              <motion.div
                initial={false}
                animate={{ width: `${zoom * 100}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 32, mass: 0.8 }}
                className="mx-auto shrink-0"
              >
                {stageImageUrl ? (
                  <img
                    src={stageImageUrl}
                    alt={`${isPdfPreview ? 'Page 1 preview' : 'Preview'} of ${certificate.title}`}
                    draggable={false}
                    className="block h-auto w-full rounded-2xl border border-silver-300 bg-white shadow-lift"
                  />
                ) : stagePdfUrl ? (
                  <div className="aspect-[1.42/1] w-full overflow-hidden rounded-2xl border border-silver-300 bg-white shadow-lift">
                    <object
                      data={`${stagePdfUrl}#page=1&view=FitH`}
                      type="application/pdf"
                      aria-label={`PDF preview of ${certificate.title}`}
                      className="h-full w-full"
                    >
                      <div className="mesh-panel flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
                        <FileText className="h-8 w-8 text-cobalt-700" aria-hidden="true" />
                        <p className="text-[13px] font-semibold text-navy-800">
                          PDF preview is not available in this browser.
                        </p>
                        <a
                          href={stagePdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[12.5px] font-semibold text-cobalt-700 underline underline-offset-4"
                        >
                          Open the PDF in a new tab
                        </a>
                      </div>
                    </object>
                  </div>
                ) : (
                  <CertificateArtwork certificate={certificate} className="shadow-lift" />
                )}
              </motion.div>
            </div>
          </div>

          {/* Stage controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" role="group" aria-label="Zoom certificate preview">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                title="Zoom out"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-silver-300 bg-white text-navy-700 transition-colors hover:border-cobalt-700 hover:text-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                aria-label={`Zoom level ${Math.round(zoom * 100)} percent`}
                className="inline-flex h-9 w-[4.25rem] items-center justify-center rounded-full border border-silver-300 bg-white font-mono text-[11px] font-semibold tabular-nums text-navy-800"
              >
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                title="Zoom in"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-silver-300 bg-white text-navy-700 transition-colors hover:border-cobalt-700 hover:text-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                disabled={!zoomed}
                className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-full border border-silver-300 bg-white px-3.5 text-[12px] font-semibold text-navy-700 transition-colors hover:border-cobalt-700 hover:text-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Fit
              </button>
            </div>

            <p className="inline-flex items-center gap-1.5 text-[11px] leading-snug text-navy-400">
              <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Zoom to 250% · scroll the stage to pan and inspect details</span>
              <span className="sm:hidden">Zoom in, then scroll to pan</span>
            </p>
          </div>

          {/* Source file + original Drive link */}
          {hasAssetUrl || hasVerificationUrl ? (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-silver-200 pt-4">
              {hasAssetUrl ? (
                <a
                  href={certificate.assetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles('secondary', 'sm')}
                >
                  <FileText className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                  {certificate.assetType === 'pdf' ? 'Open PDF' : 'Open file'}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
              {hasVerificationUrl ? (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles('primary', 'sm')}
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  View Original
                  <span className="sr-only"> on {safeHostname(certificate.verificationUrl) || 'the source site'} (opens in a new tab)</span>
                </a>
              ) : null}
              {hasVerificationUrl ? (
                <span className="truncate font-mono text-[10px] text-navy-400">
                  {safeHostname(certificate.verificationUrl)}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Credential record */}
        <div className="flex flex-col px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center rounded-full border px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em]',
                style.badge,
              )}
            >
              {certificate.category}
            </span>
            {hasExpiry ? (
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em]',
                  expired
                    ? 'border-red-200 bg-red-50 text-red-700'
                    : 'border-cobalt-200 bg-cobalt-50 text-cobalt-700',
                )}
              >
                <Clock className="h-3 w-3" aria-hidden="true" />
                {statusLabel}
              </span>
            ) : null}
          </div>

          <h2
            id="certificate-spotlight-title"
            className="mt-4 text-balance text-[1.5rem] font-bold leading-[1.16] tracking-tightest text-navy-900 sm:text-[1.72rem]"
          >
            {certificate.title}
          </h2>

          {hasIssuer ? (
            <p className="mt-3 flex items-start gap-2 text-[13.5px] font-semibold leading-snug text-navy-700">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-700" aria-hidden="true" />
              {certificate.issuer}
            </p>
          ) : null}

          <p className="mt-4 text-pretty text-[14px] leading-[1.78] text-navy-600">
            {certificate.description}
          </p>

          {/* Credential ID + copy — only when the credential carries an ID */}
          {hasCredentialId ? (
            <div className="mt-6 rounded-2xl border border-silver-300 bg-cream/75 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-navy-400">
                    Credential ID
                  </p>
                  <p className="mt-1.5 break-all font-mono text-[13.5px] font-semibold tracking-[0.02em] text-navy-900">
                    {certificate.credentialId}
                  </p>
                </div>
                <Button
                  variant={copyState === 'copied' ? 'subtle' : 'secondary'}
                  size="sm"
                  onClick={handleCopy}
                  aria-label={`Copy credential ID ${certificate.credentialId}`}
                  className="shrink-0"
                >
                  {copyState === 'copied' ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copyState === 'copied' ? 'Copied' : 'Copy ID'}
                </Button>
              </div>
              <p
                role="status"
                aria-live="polite"
                className={cn(
                  'mt-2 min-h-[17px] text-[11.5px] leading-snug',
                  copyState === 'error' ? 'text-red-600' : 'text-cobalt-700',
                )}
              >
                {copyState === 'copied'
                  ? 'Credential ID copied to clipboard.'
                  : copyState === 'error'
                    ? 'Clipboard unavailable — select the ID above and copy it manually.'
                    : ''}
              </p>
            </div>
          ) : null}

          {/* Dates — only fields the certificate actually provides */}
          {dateRows.length > 0 ? (
            <dl className="mt-3 grid grid-cols-2 gap-3">
              {dateRows.map((row) => (
                <div
                  key={row.label}
                  className={cn(
                    'rounded-xl border border-silver-200 bg-white px-3.5 py-3',
                    dateRows.length === 1 && 'col-span-2',
                  )}
                >
                  <dt className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-navy-400">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-navy-800">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {/* Skills */}
          {certificate.skills.length > 0 ? (
            <div className="mt-6">
              <h3 className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-navy-400">
                Skills &amp; focus
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {certificate.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-silver-300 bg-white px-2.5 py-1.5 text-[12px] font-medium text-navy-700"
                  >
                    <Check className="h-3 w-3 text-cobalt-600" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Preview notes */}
          <div className="mt-6">
            <h3 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800">
              <ListChecks className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
              Inspection notes
            </h3>
            {notes.length > 0 ? (
              <ol className="mt-3 space-y-2.5">
                {notes.map((note, index) => (
                  <li
                    key={`${index}-${note.slice(0, 24)}`}
                    className="flex items-start gap-2.5 rounded-xl border border-silver-200 bg-white px-3.5 py-3"
                  >
                    <span className="mt-px inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-md border border-cobalt-200 bg-cobalt-50 font-mono text-[9.5px] font-semibold text-cobalt-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[13px] leading-[1.68] text-navy-600">{note}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-silver-300 bg-cream/60 px-3.5 py-3 text-[13px] text-navy-500">
                No inspection notes have been added for this credential yet. Use Edit credential
                to add notes.
              </p>
            )}
          </div>

          {certificate.isCustom ? (
            <p className="mt-5 flex items-start gap-2 text-[11.5px] leading-relaxed text-navy-400">
              <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Local entry — stored privately in this browser via localStorage. Clearing site data or
              restoring defaults removes it.
            </p>
          ) : null}

          {/* Manage */}
          <div className="mt-7 border-t border-silver-200 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button variant="secondary" size="md" onClick={() => onEdit(certificate)}>
                <Pencil className="h-4 w-4" aria-hidden="true" />
                Edit credential
              </Button>
              <Button
                ref={deleteButtonRef}
                variant="danger"
                size="md"
                onClick={() => setConfirmingDelete((value) => !value)}
                aria-expanded={confirmingDelete}
                aria-controls="certificate-delete-panel"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                {confirmingDelete ? 'Cancel delete' : 'Delete'}
              </Button>
            </div>

            <AnimatePresence initial={false}>
              {confirmingDelete ? (
                <motion.div
                  id="certificate-delete-panel"
                  key="delete-panel"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 rounded-2xl border border-red-200 bg-red-50/70 p-4">
                    <p className="flex items-start gap-2 text-[13px] font-medium leading-relaxed text-red-800">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      Remove “{certificate.title}” from your register? This action cannot be undone.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button
                        ref={confirmDeleteRef}
                        variant="danger"
                        size="sm"
                        onClick={() => onDelete(certificate)}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete permanently
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setConfirmingDelete(false);
                          deleteButtonRef.current?.focus({ preventScroll: true });
                        }}
                      >
                        Keep credential
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
