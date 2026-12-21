import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, Check, HardDrive, Plus } from 'lucide-react';
import { CERTIFICATE_CATEGORIES } from '../../data/portfolioData';
import { cn } from '../../lib/presentation';
import type {
  Certificate,
  CertificateCategory,
  CertificateFormData,
} from '../../types/portfolio';
import { Button } from '../ui/Button';
import { Modal, ModalCloseButton } from '../ui/Modal';

export type CertificateFormMode = 'add' | 'edit';

interface CertificateFormModalProps {
  open: boolean;
  mode: CertificateFormMode;
  initial: Certificate | null;
  onClose: () => void;
  onSave: (data: CertificateFormData, existingId?: string) => void;
}

/**
 * Add / edit credential dialog. Values are validated locally, normalised, and
 * handed to the parent, which persists the updated register in localStorage.
 */
export function CertificateFormModal({
  open,
  mode,
  initial,
  onClose,
  onSave,
}: CertificateFormModalProps) {
  // Preserve the last form payload while the modal exit animation plays.
  const cachedRef = useRef<{ mode: CertificateFormMode; initial: Certificate | null }>({
    mode,
    initial,
  });
  if (open) cachedRef.current = { mode, initial };
  const shown = open ? { mode, initial } : cachedRef.current;
  const formKey = `${shown.mode}-${shown.initial?.id ?? 'new'}`;

  return (
    <Modal open={open} onClose={onClose} size="lg" labelledBy="certificate-form-title">
      <CertificateForm
        key={formKey}
        mode={shown.mode}
        initial={shown.initial}
        onClose={onClose}
        onSave={onSave}
      />
    </Modal>
  );
}

interface FormValues {
  title: string;
  issuer: string;
  category: CertificateCategory;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  description: string;
  skillsText: string;
  previewNotesText: string;
  verificationUrl: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const FIELD_IDS: Record<keyof FormValues, string> = {
  title: 'cert-field-title',
  issuer: 'cert-field-issuer',
  category: 'cert-field-category',
  issueDate: 'cert-field-issue-date',
  expiryDate: 'cert-field-expiry-date',
  credentialId: 'cert-field-credential-id',
  description: 'cert-field-description',
  skillsText: 'cert-field-skills',
  previewNotesText: 'cert-field-notes',
  verificationUrl: 'cert-field-verification-url',
};

const FIELD_ORDER: Array<keyof FormValues> = [
  'title',
  'issuer',
  'category',
  'issueDate',
  'expiryDate',
  'credentialId',
  'description',
  'skillsText',
  'previewNotesText',
  'verificationUrl',
];

const LIMITS = {
  title: 120,
  issuer: 90,
  credentialId: 64,
  description: 360,
  issueDate: 40,
  expiryDate: 40,
  verificationUrl: 300,
  skills: 12,
  notes: 6,
  noteLength: 240,
} as const;

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toISOString().slice(0, 10) === value;
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function parseSkills(value: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of value.split(',')) {
    const skill = part.trim().replace(/\s+/g, ' ');
    if (!skill) continue;
    const key = skill.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(skill);
  }
  return result;
}

function parseNotes(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/\s+/g, ' '))
    .filter((line) => line.length > 0);
}

function validate(values: FormValues): { errors: FormErrors; data?: CertificateFormData } {
  const errors: FormErrors = {};

  const title = values.title.trim();
  const issuer = values.issuer.trim();
  const credentialId = values.credentialId.trim();
  const description = values.description.trim();
  const issueDate = values.issueDate.trim();
  const expiryRaw = values.expiryDate.trim();
  const verificationUrl = values.verificationUrl.trim();
  const skills = parseSkills(values.skillsText);
  const notes = parseNotes(values.previewNotesText);

  if (title.length < 3) errors.title = 'Enter a credential title of at least 3 characters.';
  else if (title.length > LIMITS.title)
    errors.title = `Keep the title under ${LIMITS.title} characters.`;

  if (issuer.length > LIMITS.issuer) {
    errors.issuer = `Keep the issuer name under ${LIMITS.issuer} characters.`;
  }

  if (!CERTIFICATE_CATEGORIES.includes(values.category)) {
    errors.category = 'Choose a valid category.';
  }

  if (issueDate) {
    if (/^\d{4}-/.test(issueDate)) {
      if (!isValidIsoDate(issueDate)) {
        errors.issueDate = 'Use YYYY-MM-DD, or a descriptive value such as “2025” or “October 2026”.';
      }
    } else if (issueDate.length < 4 || issueDate.length > LIMITS.issueDate) {
      errors.issueDate = 'Enter a valid date or a descriptive value such as “2025” or “October 2026”.';
    }
  }

  let expiryDate = expiryRaw;
  if (expiryRaw) {
    if (/^\d{4}-/.test(expiryRaw)) {
      if (!isValidIsoDate(expiryRaw)) {
        errors.expiryDate = 'Use YYYY-MM-DD, or a descriptive value such as “No expiry”.';
      } else if (
        isValidIsoDate(issueDate) &&
        expiryRaw < issueDate
      ) {
        errors.expiryDate = 'Expiry date must be on or after the issue date.';
      }
    } else if (expiryRaw.length < 4 || expiryRaw.length > LIMITS.expiryDate) {
      errors.expiryDate = 'Enter a valid date or a descriptive value such as “No expiry”.';
    }
  }

  if (credentialId.length > LIMITS.credentialId) {
    errors.credentialId = `Keep the credential ID under ${LIMITS.credentialId} characters.`;
  } else if (credentialId.length === 1) {
    errors.credentialId = 'Enter the full credential ID or leave the field blank.';
  }

  if (description.length < 10) {
    errors.description = 'Add a short description of at least 10 characters.';
  } else if (description.length > LIMITS.description) {
    errors.description = `Keep the description under ${LIMITS.description} characters.`;
  }

  if (skills.length > LIMITS.skills) {
    errors.skillsText = `Add up to ${LIMITS.skills} skill tags.`;
  } else if (skills.some((skill) => skill.length > 40)) {
    errors.skillsText = 'Keep each skill tag under 40 characters.';
  }

  if (notes.length > LIMITS.notes) {
    errors.previewNotesText = `Add up to ${LIMITS.notes} preview notes — one per line.`;
  } else if (notes.some((note) => note.length > LIMITS.noteLength)) {
    errors.previewNotesText = `Keep each preview note under ${LIMITS.noteLength} characters.`;
  }

  if (verificationUrl) {
    if (verificationUrl.length > LIMITS.verificationUrl) {
      errors.verificationUrl = 'That URL is too long.';
    } else if (!isHttpUrl(verificationUrl)) {
      errors.verificationUrl = 'Enter a full URL beginning with https:// or http://.';
    }
  }

  if (Object.keys(errors).length > 0) return { errors };

  return {
    errors,
    data: {
      title,
      issuer,
      category: values.category,
      issueDate,
      expiryDate,
      credentialId,
      description,
      skills,
      previewNotes: notes,
      verificationUrl,
    },
  };
}

interface CertificateFormProps {
  mode: CertificateFormMode;
  initial: Certificate | null;
  onClose: () => void;
  onSave: (data: CertificateFormData, existingId?: string) => void;
}

function CertificateForm({ mode, initial, onClose, onSave }: CertificateFormProps) {
  const [values, setValues] = useState<FormValues>(() => ({
    title: initial?.title ?? '',
    issuer: initial?.issuer ?? '',
    category: initial?.category ?? CERTIFICATE_CATEGORIES[0] ?? 'Competition & Achievement',
    issueDate: initial?.issueDate ?? '',
    expiryDate: initial?.expiryDate ?? '',
    credentialId: initial?.credentialId ?? '',
    description: initial?.description ?? '',
    skillsText: initial?.skills.join(', ') ?? '',
    previewNotesText: initial?.previewNotes.join('\n') ?? '',
    verificationUrl: initial?.verificationUrl ?? '',
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const isEdit = mode === 'edit' && Boolean(initial);
  const heading = isEdit ? 'Edit credential' : 'Add credential';

  const setField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (submitted) {
      setErrors((current) => {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const fieldClass = (field: keyof FormValues, extra?: string) =>
    cn(
      'field-input scroll-mt-24 scroll-mb-28',
      errors[field] && 'border-red-300 focus:border-red-500 focus:ring-red-500/15',
      extra,
    );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const { errors: nextErrors, data } = validate(values);
    setErrors(nextErrors);

    if (!data) {
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        window.requestAnimationFrame(() => {
          document.getElementById(FIELD_IDS[firstInvalid])?.focus();
        });
      }
      return;
    }

    onSave(data, isEdit && initial ? initial.id : undefined);
  };

  const skillPreview = parseSkills(values.skillsText).slice(0, LIMITS.skills);
  const noteLineCount = parseNotes(values.previewNotesText).length;
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-col">
      {/* Sticky header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-silver-200 bg-white/95 px-5 py-4 backdrop-blur-md sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cobalt-200 bg-cobalt-50 text-cobalt-700 shadow-silver">
            {isEdit ? (
              <Check className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Plus className="h-5 w-5" aria-hidden="true" />
            )}
          </span>
          <div className="min-w-0">
            <h2
              id="certificate-form-title"
              className="text-[1.1rem] font-bold tracking-[-0.02em] text-navy-900"
            >
              {heading}
            </h2>
            <p className="mt-0.5 text-[11.5px] leading-snug text-navy-500">
              Credential register · saved locally in this browser
            </p>
          </div>
        </div>
        <ModalCloseButton onClick={onClose} label="Close credential form" />
      </header>

      {/* Fields */}
      <div className="flex-1 space-y-5 px-5 py-6 sm:px-7">
        {submitted && hasErrors ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium leading-relaxed text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Please review the highlighted fields before saving this credential.
          </div>
        ) : null}

        <div>
          <label htmlFor={FIELD_IDS.title} className="field-label">
            Credential title <span className="text-cobalt-700">*</span>
          </label>
          <input
            id={FIELD_IDS.title}
            data-autofocus=""
            type="text"
            value={values.title}
            onChange={(event) => setField('title', event.target.value)}
            maxLength={LIMITS.title + 20}
            placeholder="e.g. Coding Camp — Intro to Software Engineering"
            autoComplete="off"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? `${FIELD_IDS.title}-error` : undefined}
            className={fieldClass('title')}
          />
          <FieldError id={`${FIELD_IDS.title}-error`} message={errors.title} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={FIELD_IDS.issuer} className="field-label">
              Issuing organisation{' '}
              <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
            </label>
            <input
              id={FIELD_IDS.issuer}
              type="text"
              value={values.issuer}
              onChange={(event) => setField('issuer', event.target.value)}
              placeholder="e.g. RevoU"
              autoComplete="off"
              aria-invalid={Boolean(errors.issuer)}
              aria-describedby={errors.issuer ? `${FIELD_IDS.issuer}-error` : undefined}
              className={fieldClass('issuer')}
            />
            <FieldError id={`${FIELD_IDS.issuer}-error`} message={errors.issuer} />
          </div>

          <div>
            <label htmlFor={FIELD_IDS.category} className="field-label">
              Category <span className="text-cobalt-700">*</span>
            </label>
            <select
              id={FIELD_IDS.category}
              value={values.category}
              onChange={(event) => setField('category', event.target.value as CertificateCategory)}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? `${FIELD_IDS.category}-error` : undefined}
              className={cn(fieldClass('category'), 'cursor-pointer appearance-none bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10')}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
              }}
            >
              {CERTIFICATE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <FieldError id={`${FIELD_IDS.category}-error`} message={errors.category} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={FIELD_IDS.issueDate} className="field-label">
              Issue date <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
            </label>
            <input
              id={FIELD_IDS.issueDate}
              type="text"
              value={values.issueDate}
              onChange={(event) => setField('issueDate', event.target.value)}
              placeholder="YYYY-MM-DD, 2025, or October 2026"
              autoComplete="off"
              aria-invalid={Boolean(errors.issueDate)}
              aria-describedby={
                errors.issueDate ? `${FIELD_IDS.issueDate}-error` : `${FIELD_IDS.issueDate}-hint`
              }
              className={fieldClass('issueDate')}
            />
            {errors.issueDate ? (
              <FieldError id={`${FIELD_IDS.issueDate}-error`} message={errors.issueDate} />
            ) : (
              <p id={`${FIELD_IDS.issueDate}-hint`} className="mt-1.5 text-[11.5px] leading-relaxed text-navy-400">
                Use YYYY-MM-DD for a full date, or the wording printed on the certificate. Leave
                blank if no date is shown.
              </p>
            )}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.expiryDate} className="field-label">
              Valid through{' '}
              <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
            </label>
            <input
              id={FIELD_IDS.expiryDate}
              type="text"
              value={values.expiryDate}
              onChange={(event) => setField('expiryDate', event.target.value)}
              placeholder="YYYY-MM-DD or No expiry"
              autoComplete="off"
              aria-invalid={Boolean(errors.expiryDate)}
              aria-describedby={
                errors.expiryDate ? `${FIELD_IDS.expiryDate}-error` : `${FIELD_IDS.expiryDate}-hint`
              }
              className={fieldClass('expiryDate')}
            />
            {errors.expiryDate ? (
              <FieldError id={`${FIELD_IDS.expiryDate}-error`} message={errors.expiryDate} />
            ) : (
              <p id={`${FIELD_IDS.expiryDate}-hint`} className="mt-1.5 text-[11.5px] leading-relaxed text-navy-400">
                Leave blank for “No expiry”, or enter a date as YYYY-MM-DD or descriptive text.
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={FIELD_IDS.credentialId} className="field-label">
              Credential ID{' '}
              <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
            </label>
            <input
              id={FIELD_IDS.credentialId}
              type="text"
              value={values.credentialId}
              onChange={(event) => setField('credentialId', event.target.value)}
              placeholder="e.g. CCSE-110526-01-1-00057"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={Boolean(errors.credentialId)}
              aria-describedby={
                errors.credentialId ? `${FIELD_IDS.credentialId}-error` : undefined
              }
              className={fieldClass('credentialId', 'font-mono text-[13px]')}
            />
            <FieldError id={`${FIELD_IDS.credentialId}-error`} message={errors.credentialId} />
            {!errors.credentialId ? (
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-navy-400">
                Leave blank when the certificate has no credential number.
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.verificationUrl} className="field-label">
              Verification URL <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
            </label>
            <input
              id={FIELD_IDS.verificationUrl}
              type="text"
              inputMode="url"
              value={values.verificationUrl}
              onChange={(event) => setField('verificationUrl', event.target.value)}
              placeholder="https://drive.google.com/file/d/.../view"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={Boolean(errors.verificationUrl)}
              aria-describedby={
                errors.verificationUrl ? `${FIELD_IDS.verificationUrl}-error` : undefined
              }
              className={fieldClass('verificationUrl')}
            />
            <FieldError id={`${FIELD_IDS.verificationUrl}-error`} message={errors.verificationUrl} />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor={FIELD_IDS.description} className="field-label">
              Description <span className="text-cobalt-700">*</span>
            </label>
            <span
              className={cn(
                'mb-1.5 font-mono text-[10px] tabular-nums',
                values.description.trim().length > LIMITS.description ? 'text-red-600' : 'text-navy-400',
              )}
            >
              {values.description.trim().length}/{LIMITS.description}
            </span>
          </div>
          <textarea
            id={FIELD_IDS.description}
            rows={3}
            value={values.description}
            onChange={(event) => setField('description', event.target.value)}
            placeholder="What does this credential validate, and at what level?"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? `${FIELD_IDS.description}-error` : undefined}
            className={fieldClass('description', 'resize-y leading-relaxed')}
          />
          <FieldError id={`${FIELD_IDS.description}-error`} message={errors.description} />
        </div>

        <div>
          <label htmlFor={FIELD_IDS.skillsText} className="field-label">
            Skills validated{' '}
            <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
          </label>
          <input
            id={FIELD_IDS.skillsText}
            type="text"
            value={values.skillsText}
            onChange={(event) => setField('skillsText', event.target.value)}
            placeholder="e.g. Software Engineering Fundamentals, Web Development"
            autoComplete="off"
            aria-invalid={Boolean(errors.skillsText)}
            aria-describedby={
              errors.skillsText ? `${FIELD_IDS.skillsText}-error` : `${FIELD_IDS.skillsText}-hint`
            }
            className={fieldClass('skillsText')}
          />
          {errors.skillsText ? (
            <FieldError id={`${FIELD_IDS.skillsText}-error`} message={errors.skillsText} />
          ) : (
            <p id={`${FIELD_IDS.skillsText}-hint`} className="mt-1.5 text-[11.5px] leading-relaxed text-navy-400">
              Separate skills with commas — up to {LIMITS.skills} tags.
            </p>
          )}
          {skillPreview.length > 0 ? (
            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Skill tags preview">
              {skillPreview.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-cobalt-200 bg-cobalt-50 px-2 py-1 text-[11.5px] font-medium text-cobalt-700"
                >
                  {skill}
                </li>
              ))}
              {parseSkills(values.skillsText).length > LIMITS.skills ? (
                <li className="rounded-md border border-red-200 bg-red-50 px-2 py-1 text-[11.5px] font-medium text-red-700">
                  +{parseSkills(values.skillsText).length - LIMITS.skills} over limit
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor={FIELD_IDS.previewNotesText} className="field-label">
              Preview notes{' '}
              <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
            </label>
            <span
              className={cn(
                'mb-1.5 font-mono text-[10px] tabular-nums',
                noteLineCount > LIMITS.notes ? 'text-red-600' : 'text-navy-400',
              )}
            >
              {noteLineCount}/{LIMITS.notes} notes
            </span>
          </div>
          <textarea
            id={FIELD_IDS.previewNotesText}
            rows={4}
            value={values.previewNotesText}
            onChange={(event) => setField('previewNotesText', event.target.value)}
            placeholder={'One note per line, for example:\nIssued by RevoU on 15 May 2026.\nCompleted a 1-week certified online course.'}
            aria-invalid={Boolean(errors.previewNotesText)}
            aria-describedby={
              errors.previewNotesText
                ? `${FIELD_IDS.previewNotesText}-error`
                : `${FIELD_IDS.previewNotesText}-hint`
            }
            className={fieldClass('previewNotesText', 'resize-y leading-relaxed')}
          />
          {errors.previewNotesText ? (
            <FieldError id={`${FIELD_IDS.previewNotesText}-error`} message={errors.previewNotesText} />
          ) : (
            <p id={`${FIELD_IDS.previewNotesText}-hint`} className="mt-1.5 text-[11.5px] leading-relaxed text-navy-400">
              One note per line — up to {LIMITS.notes}. Notes appear in the Spotlight Inspection panel.
            </p>
          )}
        </div>
      </div>

      {/* Sticky footer */}
      <footer className="sticky bottom-0 z-30 flex flex-col-reverse gap-3 border-t border-silver-200 bg-white/95 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="flex items-center gap-1.5 text-[11.5px] leading-snug text-navy-400">
          <HardDrive className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Stored in this browser only.
        </p>
        <div className="flex items-center gap-2.5">
          <Button variant="secondary" size="md" onClick={onClose} className="flex-1 sm:flex-none">
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md" className="flex-1 sm:flex-none">
            {isEdit ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            {isEdit ? 'Save changes' : 'Add to register'}
          </Button>
        </div>
      </footer>
    </form>
  );
}

interface FieldErrorProps {
  id: string;
  message?: string;
}

function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[12px] font-medium leading-snug text-red-600"
    >
      <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}
