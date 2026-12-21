import { useEffect, useMemo, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, HardDrive, Plus, RotateCcw, X } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATE_FILTERS,
  DEFAULT_CERTIFICATES,
} from '../data/portfolioData';
import { cloneDefaultCertificates, createLocalCertificateId } from '../lib/certificates';
import type {
  Certificate,
  CertificateCategory,
  CertificateFormData,
  FilterValue,
} from '../types/portfolio';
import { CertificateCard } from './certificates/CertificateCard';
import { CertificateFormModal } from './certificates/CertificateFormModal';
import type { CertificateFormMode } from './certificates/CertificateFormModal';
import { CertificateSpotlightModal } from './certificates/CertificateSpotlightModal';
import { Button } from './ui/Button';
import { FilterPills } from './ui/FilterPills';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

type CertificateModalState =
  | { kind: 'inspect'; certificateId: string }
  | { kind: 'add' }
  | { kind: 'edit'; certificateId: string }
  | null;

/* -------------------------------- Section -------------------------------- */

interface CertificatesSectionProps {
  certificates: Certificate[];
  setCertificates: Dispatch<SetStateAction<Certificate[]>>;
}

/**
 * Section 05 — the signature Credentials Register:
 * filterable grid + Spotlight Inspection modal + locally persisted add/edit
 * and delete management. Certificate state is owned by <App /> so the
 * print-only CV always reflects the latest register.
 */
export function CertificatesSection({ certificates, setCertificates }: CertificatesSectionProps) {
  const [filter, setFilter] = useState<FilterValue<CertificateCategory>>('All');
  const [modal, setModal] = useState<CertificateModalState>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const isCustomised = useMemo(
    () => JSON.stringify(certificates) !== JSON.stringify(DEFAULT_CERTIFICATES),
    [certificates],
  );

  const counts = useMemo<Record<FilterValue<CertificateCategory>, number>>(() => {
    const next = { All: certificates.length } as Record<FilterValue<CertificateCategory>, number>;
    for (const category of CERTIFICATE_CATEGORIES) next[category] = 0;
    for (const certificate of certificates) {
      next[certificate.category] += 1;
    }
    return next;
  }, [certificates]);

  const filteredCertificates = useMemo(
    () =>
      filter === 'All'
        ? certificates
        : certificates.filter((certificate) => certificate.category === filter),
    [certificates, filter],
  );

  const activeCertificate =
    modal?.kind === 'inspect'
      ? certificates.find((certificate) => certificate.id === modal.certificateId) ?? null
      : null;

  const editingCertificate =
    modal?.kind === 'edit'
      ? certificates.find((certificate) => certificate.id === modal.certificateId) ?? null
      : null;

  const formOpen =
    modal?.kind === 'add' || (modal?.kind === 'edit' && editingCertificate !== null);
  const formMode: CertificateFormMode = modal?.kind === 'edit' ? 'edit' : 'add';

  /* ------------------------------ Handlers ------------------------------- */

  const openAdd = () => {
    setConfirmReset(false);
    setModal({ kind: 'add' });
  };

  const openInspect = (certificateId: string) => {
    setConfirmReset(false);
    setModal({ kind: 'inspect', certificateId });
  };

  const closeModal = () => {
    setModal(null);
  };

  const handleEdit = (certificate: Certificate) => {
    setModal({ kind: 'edit', certificateId: certificate.id });
  };

  const handleSave = (data: CertificateFormData, existingId?: string) => {
    if (existingId) {
      setCertificates((current) =>
        current.map((certificate) =>
          certificate.id === existingId ? { ...certificate, ...data, isCustom: true } : certificate,
        ),
      );
      setFilter('All');
      setModal({ kind: 'inspect', certificateId: existingId });
      setStatus(`“${data.title}” updated. Your changes are saved in this browser.`);
      return;
    }

    const newCertificate: Certificate = {
      ...data,
      id: createLocalCertificateId(),
      isCustom: true,
    };
    setCertificates((current) => [newCertificate, ...current]);
    setFilter('All');
    setModal({ kind: 'inspect', certificateId: newCertificate.id });
    setStatus(`“${data.title}” added to your credential register.`);
  };

  const handleDelete = (certificate: Certificate) => {
    setCertificates((current) => current.filter((entry) => entry.id !== certificate.id));
    setModal(null);
    setStatus(`“${certificate.title}” removed from your credential register.`);
  };

  const restoreDefaults = () => {
    setCertificates(cloneDefaultCertificates());
    setFilter('All');
    setModal(null);
    setConfirmReset(false);
    setStatus('Credential register restored to the curated defaults.');
  };

  /* -------------------------------- Render -------------------------------- */

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_38%_at_100%_0%,rgba(56,189,248,0.13)_0%,rgba(56,189,248,0)_70%),radial-gradient(40%_36%_at_0%_75%,rgba(14,165,233,0.06)_0%,rgba(14,165,233,0)_72%)]"
      />

      <div className="container-page relative">
        <SectionHeading
          index="05"
          eyebrow="Credentials Register"
          headingId="certificates-heading"
          title={
            <>
              Credentials,
              <br />
              <span className="font-display text-[1.08em] font-normal italic text-cobalt-700">
                open for inspection.
              </span>
            </>
          }
          lede="A verifiable register spanning competitions, programming training, AI and digital skills, and webinars. Filter by category, spotlight any entry to zoom its certificate preview and read inspection notes, or add and edit entries — saved privately in this browser."
          aside={
            <div className="flex flex-wrap items-center gap-2.5">
              {confirmReset ? (
                <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-silver-300 bg-white p-2 pl-3.5 shadow-silver sm:rounded-full">
                  <span className="text-[12px] font-medium text-navy-600">
                    Replace register with defaults?
                  </span>
                  <Button variant="primary" size="sm" onClick={restoreDefaults}>
                    Confirm
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
                    Cancel
                  </Button>
                </div>
              ) : (
                <>
                  <Button variant="primary" size="md" onClick={openAdd}>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add credential
                  </Button>
                  {isCustomised ? (
                    <Button variant="secondary" size="md" onClick={() => setConfirmReset(true)}>
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Restore defaults
                    </Button>
                  ) : null}
                </>
              )}
            </div>
          }
        />

        {/* Filter row */}
        <Reveal delay={0.08} className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterPills
            options={CERTIFICATE_FILTERS}
            value={filter}
            onChange={setFilter}
            layoutId="certificate-filter-indicator"
            counts={counts}
            ariaLabel="Filter credentials by category"
          />
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4 lg:flex-col lg:items-end lg:gap-2 xl:flex-row xl:items-center">
            <p className="text-[12.5px] text-navy-500" aria-live="polite">
              Showing{' '}
              <span className="font-semibold text-navy-800">
                {filteredCertificates.length} of {certificates.length}
              </span>{' '}
              credentials
            </p>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-silver-300 bg-white/85 px-3 py-1.5 text-[11.5px] font-medium text-navy-500 lg:self-auto">
              <HardDrive className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
              Persisted in this browser
            </span>
          </div>
        </Reveal>

        {/* Status notification */}
        <AnimatePresence initial={false}>
          {status ? (
            <motion.div
              key="certificate-status"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div
                role="status"
                className="flex items-start justify-between gap-3 rounded-xl border border-cobalt-200 bg-cobalt-50 px-4 py-3 text-[13px] font-medium text-cobalt-900"
              >
                <span className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-700" aria-hidden="true" />
                  {status}
                </span>
                <button
                  type="button"
                  onClick={() => setStatus(null)}
                  aria-label="Dismiss notification"
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-cobalt-700 transition-colors hover:bg-cobalt-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Register grid / empty state */}
        {filteredCertificates.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-silver-400 bg-white/70 px-6 py-14 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cobalt-200 bg-cobalt-50 text-cobalt-700 shadow-silver">
              <Award className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-[1.15rem] font-bold tracking-[-0.015em] text-navy-900">
              {filter === 'All' ? 'Your credential register is empty' : `No ${filter} credentials yet`}
            </h3>
            <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-navy-600">
              {filter === 'All'
                ? `Add your first credential, or restore the curated register of ${DEFAULT_CERTIFICATES.length} default entries.`
                : 'Add a credential in this category, or switch back to view the rest of the register.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <Button variant="primary" size="md" onClick={openAdd}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add credential
              </Button>
              {filter !== 'All' ? (
                <Button variant="secondary" size="md" onClick={() => setFilter('All')}>
                  Show all credentials
                </Button>
              ) : null}
              {filter === 'All' ? (
                <Button variant="secondary" size="md" onClick={restoreDefaults}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Restore defaults
                </Button>
              ) : null}
            </div>
          </motion.div>
        ) : (
          <motion.div layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredCertificates.map((certificate) => (
                <CertificateCard
                  key={certificate.id}
                  certificate={certificate}
                  onInspect={openInspect}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <Reveal className="mt-8">
          <p className="flex items-start gap-2 text-[12px] leading-relaxed text-navy-400">
            <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Register entries are stored only in this browser via localStorage. Editing or adding a
            credential never leaves your device; use “Restore defaults” at any time to return to the
            curated set.
          </p>
        </Reveal>
      </div>

      {/* Spotlight inspection modal */}
      <CertificateSpotlightModal
        open={activeCertificate !== null}
        certificate={activeCertificate}
        onClose={closeModal}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add / edit form modal */}
      <CertificateFormModal
        open={formOpen}
        mode={formMode}
        initial={editingCertificate}
        onClose={closeModal}
        onSave={handleSave}
      />
    </section>
  );
}
