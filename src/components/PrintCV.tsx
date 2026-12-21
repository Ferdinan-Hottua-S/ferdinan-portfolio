import {
  COMPETENCIES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';
import { formatCredentialDate } from '../lib/presentation';
import type { Certificate } from '../types/portfolio';

interface PrintCVProps {
  certificates: Certificate[];
}

function PrintHeading({ children }: { children: string }) {
  return (
    <h2 className="border-b border-navy-300 pb-1 text-[8.5pt] font-bold uppercase tracking-[0.16em] text-cobalt-800">
      {children}
    </h2>
  );
}

/**
 * Print-only, A4-optimised CV. Hidden on screen and revealed by `@media print`
 * in `src/index.css`; `window.print()` therefore produces a clean, instant
 * CV/PDF without any modal or interactive chrome. Optional rows are omitted
 * whenever the underlying record has no value for them.
 */
export function PrintCV({ certificates }: PrintCVProps) {
  return (
    <div id="print-cv" aria-hidden="true" className="bg-white text-navy-900">
      {/* Header */}
      <header className="border-b-2 border-navy-900 pb-3">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[7.5pt] font-medium uppercase tracking-[0.2em] text-cobalt-700">
              Curriculum Vitae · Indonesia &amp; International
            </p>
            <h1 className="mt-2 text-[23pt] font-bold leading-none tracking-[-0.03em] text-navy-900">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-[10.5pt] font-semibold text-navy-800">{PROFILE.title}</p>
            <p className="mt-0.5 text-[8.5pt] text-navy-600">{PROFILE.discipline}</p>
          </div>
          <div className="shrink-0 text-right text-[8pt] leading-[1.65] text-navy-700">
            <p className="font-semibold text-navy-900">{PROFILE.location}</p>
            <p>{PROFILE.email}</p>
            <p>linkedin.com/in/ferdinan-hottua-sinaga-b7828140b</p>
            <p>Portfolio CV · updated December 2026</p>
          </div>
        </div>
      </header>

      {/* Executive summary */}
      <section className="mt-4">
        <PrintHeading>Profile Summary</PrintHeading>
        <p className="mt-1.5 text-[9pt] leading-[1.55] text-navy-800">{PROFILE.executiveSummary}</p>
      </section>

      {/* Particulars + education */}
      <section className="print-avoid-break mt-4 grid grid-cols-2 gap-7">
        <div>
          <PrintHeading>Personal Particulars</PrintHeading>
          <dl className="mt-2 space-y-1.5 text-[8.5pt] leading-[1.45]">
            {PROFILE.particularities.map((item) => (
              <div key={item.label} className="grid grid-cols-[7.2rem_minmax(0,1fr)] gap-2">
                <dt className="font-semibold text-navy-700">{item.label}</dt>
                <dd className="text-navy-800">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <PrintHeading>Education &amp; Training</PrintHeading>
          <div className="mt-2 space-y-2.5">
            {EDUCATION.map((entry) => (
              <div key={entry.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[9.5pt] font-bold leading-snug text-navy-900">{entry.degree}</h3>
                  <span className="shrink-0 font-mono text-[7.5pt] text-navy-500">{entry.period}</span>
                </div>
                <p className="text-[8.5pt] font-semibold text-cobalt-700">
                  {entry.institution}
                  {entry.location ? ` · ${entry.location}` : ''}
                </p>
                <p className="text-[8.5pt] text-navy-600">
                  {entry.concentration}
                  {entry.gpa ? ` · GPA ${entry.gpa}` : ''}
                  {entry.distinction ? ` · ${entry.distinction}` : ''}
                </p>
                {entry.description ? (
                  <p className="text-[8pt] leading-[1.45] text-navy-600">{entry.description}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mt-5">
        <PrintHeading>Experience, Training &amp; Achievements</PrintHeading>
        <div className="mt-2.5 space-y-3.5">
          {EXPERIENCE.map((entry) => (
            <article key={entry.id} className="print-avoid-break border-l-2 border-cobalt-700 pl-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[10.5pt] font-bold leading-snug text-navy-900">{entry.title}</h3>
                  <p className="text-[8.5pt] font-semibold text-cobalt-700">
                    {entry.organization}
                    {entry.location ? ` · ${entry.location}` : ''} · {entry.entryType}
                  </p>
                </div>
                <p className="shrink-0 text-right font-mono text-[7.5pt] leading-relaxed text-navy-600">
                  {entry.period}
                </p>
              </div>
              <p className="mt-1 text-[8.5pt] italic leading-[1.45] text-navy-700">{entry.summary}</p>
              {entry.highlights.length > 0 ? (
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[8.5pt] leading-[1.46] text-navy-800">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}
              {entry.focusAreas.length > 0 ? (
                <p className="mt-1 text-[8pt] leading-[1.46] text-navy-700">
                  <span className="font-semibold text-navy-900">Focus areas:</span>{' '}
                  {entry.focusAreas.join(', ')}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* Competencies */}
      <section className="print-avoid-break mt-5">
        <PrintHeading>Skills &amp; Focus Areas</PrintHeading>
        <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[8pt] leading-[1.46] text-navy-700">
          {COMPETENCIES.map((group) => (
            <p key={group.id}>
              <span className="font-bold text-navy-900">
                {group.title} ({group.level}):
              </span>{' '}
              {group.skills.join(', ')}
            </p>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-5">
        <PrintHeading>Selected Projects</PrintHeading>
        <div className="mt-2.5 space-y-2.5">
          {PROJECTS.map((project) => (
            <article key={project.id} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[9.5pt] leading-snug text-navy-900">
                  <span className="font-bold">{project.title}</span>
                  <span className="font-normal text-navy-600">
                    {' '}
                    — {project.projectType} · {project.role}
                  </span>
                </h3>
                <span className="shrink-0 font-mono text-[7.5pt] text-navy-500">
                  {project.year ? project.year : project.category}
                </span>
              </div>
              <p className="mt-0.5 text-[8.5pt] leading-[1.5] text-navy-800">
                {project.summary}
                {project.outcome ? ` ${project.outcome}` : ''}
              </p>
              <p className="text-[8pt] leading-[1.46] text-navy-700">
                {project.tags.length > 0 ? (
                  <>
                    <span className="font-semibold text-navy-900">Focus areas &amp; tools:</span>{' '}
                    {project.tags.join(', ')}
                    {project.links.length > 0 ? ' · ' : ''}
                  </>
                ) : null}
                {project.links.length > 0 ? (
                  <>
                    <span className="font-semibold text-navy-900">Links:</span>{' '}
                    {project.links.map((link) => link.href).join(' · ')}
                  </>
                ) : null}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Certificates */}
      <section className="mt-5">
        <PrintHeading>Certificates &amp; Credentials</PrintHeading>
        {certificates.length > 0 ? (
          <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            {certificates.map((certificate) => {
              const meta = [
                certificate.issuer.trim(),
                certificate.issueDate.trim()
                  ? `Issued ${formatCredentialDate(certificate.issueDate)}`
                  : '',
                certificate.credentialId.trim() ? `ID ${certificate.credentialId}` : '',
                certificate.expiryDate.trim() &&
                certificate.expiryDate !== 'No expiry' &&
                certificate.expiryDate !== 'No expiry date shown on certificate'
                  ? `Valid through ${formatCredentialDate(certificate.expiryDate)}`
                  : '',
              ].filter(Boolean);
              return (
                <div key={certificate.id} className="print-avoid-break">
                  <p className="text-[8.5pt] font-bold leading-snug text-navy-900">
                    {certificate.title}
                  </p>
                  {meta.length > 0 ? (
                    <p className="text-[8pt] leading-[1.45] text-navy-700">{meta.join(' · ')}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-1.5 text-[8.5pt] text-navy-600">No credentials are currently listed.</p>
        )}
      </section>

      <footer className="mt-6 flex items-center justify-between gap-4 border-t border-navy-300 pt-2 text-[7pt] text-navy-500">
        <span>
          Generated from the portfolio of {PROFILE.name} · {PROFILE.email}
        </span>
        <span>{PROFILE.location}</span>
      </footer>
    </div>
  );
}
