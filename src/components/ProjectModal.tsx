import { useRef } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  ListChecks,
  Mail,
  Target,
  UserRound,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { cn, getProjectCategoryStyle, PROJECT_ICONS } from '../lib/presentation';
import type { Project } from '../types/portfolio';
import { buttonStyles } from './ui/Button';
import { Modal, ModalCloseButton } from './ui/Modal';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Project dossier for a selected piece of work. Presents only the fields the
 * project provides: context, highlights, outcome when recorded, focus areas /
 * tools, and any real external links.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const titleId = 'project-case-study-title';
  // Keep the last project mounted while the modal exit animation plays.
  const lastProjectRef = useRef<Project | null>(null);
  if (project) lastProjectRef.current = project;
  const shownProject = project ?? lastProjectRef.current;

  return (
    <Modal open={Boolean(project)} onClose={onClose} size="2xl" labelledBy={titleId}>
      {shownProject ? (
        <ProjectModalContent
          key={shownProject.id}
          project={shownProject}
          onClose={onClose}
          titleId={titleId}
        />
      ) : null}
    </Modal>
  );
}

interface ProjectModalContentProps {
  project: Project;
  onClose: () => void;
  titleId: string;
}

function ProjectModalContent({ project, onClose, titleId }: ProjectModalContentProps) {
  const style = getProjectCategoryStyle(project.category);
  const Icon = PROJECT_ICONS[project.icon];
  const mailSubject = encodeURIComponent(`Project question: ${project.title}`);
  const mailBody = encodeURIComponent(
    `Hello Ferdinan,\n\nI reviewed the "${project.title}" project on your portfolio and would like to connect.\n\nMessage:\n`,
  );

  return (
    <>
      {/* Header */}
      <div className="mesh-panel relative shrink-0 border-b border-silver-200 px-5 pb-6 pt-5 sm:px-8 sm:pb-7 sm:pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center rounded-full border px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em]',
                style.badge,
              )}
            >
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-silver-300 bg-white px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-navy-500">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {project.projectType}
              {project.year ? ` · ${project.year}` : ''}
            </span>
            {project.featured ? (
              <span className="rounded-full border border-cobalt-200 bg-cobalt-50 px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-cobalt-700">
                Featured project
              </span>
            ) : null}
          </div>
          <ModalCloseButton onClick={onClose} label="Close project details" className="shrink-0" />
        </div>

        <div className="mt-5 flex items-start gap-4 sm:gap-5">
          <span
            className={cn(
              'hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border shadow-silver sm:flex',
              style.iconTile,
            )}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-balance text-[1.55rem] font-bold leading-[1.14] tracking-tightest text-navy-900 sm:text-[2rem]"
            >
              {project.title}
            </h2>
            <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-navy-600">
              <span className="font-semibold text-navy-800">{project.projectType}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-silver-400" />
              <span className="inline-flex items-center gap-1">
                <UserRound className="h-3.5 w-3.5 text-silver-500" aria-hidden="true" />
                {project.role}
              </span>
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-pretty text-[15px] leading-[1.78] text-navy-600">
          {project.summary}
        </p>
      </div>

      {/* Body */}
      <div className="px-5 py-6 sm:px-8 sm:py-7">
        {/* Context */}
        <section aria-labelledby="project-context-title">
          <h3
            id="project-context-title"
            className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800"
          >
            <Target className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
            Background &amp; context
          </h3>
          <p className="mt-3 text-pretty text-[14.5px] leading-[1.82] text-navy-600">
            {project.context}
          </p>
        </section>

        {/* Highlights */}
        {project.highlights.length > 0 ? (
          <section aria-labelledby="project-highlights-title" className="mt-7">
            <h3
              id="project-highlights-title"
              className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800"
            >
              <ListChecks className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
              What was done
            </h3>
            <ul className="mt-3 space-y-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-silver-200 bg-cream/70 p-4 text-[13.5px] leading-[1.7] text-navy-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full border border-cobalt-600 bg-cobalt-100"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Outcome */}
        {project.outcome ? (
          <section
            aria-labelledby="project-outcome-title"
            className="mt-7 rounded-2xl border border-cobalt-200 bg-cobalt-50/70 p-5 sm:p-6"
          >
            <h3
              id="project-outcome-title"
              className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt-800"
            >
              <CheckCircle2 className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
              Outcome
            </h3>
            <p className="mt-2.5 text-pretty text-[14.5px] font-medium leading-[1.78] text-navy-800">
              {project.outcome}
            </p>
          </section>
        ) : null}

        {/* Focus areas / tools */}
        {project.tags.length > 0 ? (
          <section aria-labelledby="project-tags-title" className="mt-7">
            <h3
              id="project-tags-title"
              className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-navy-400"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Focus areas &amp; tools
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-lg border border-silver-300 bg-white px-2.5 py-1.5 text-[12px] font-medium text-navy-700"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Links */}
        {project.links.length > 0 ? (
          <section aria-labelledby="project-links-title" className="mt-7">
            <h3
              id="project-links-title"
              className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-navy-400"
            >
              Project links
            </h3>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles('secondary', 'sm')}
                >
                  <ExternalLink className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {/* Actions */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-silver-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`}
            className={buttonStyles('primary', 'md')}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Ask about this project
          </a>
          <button type="button" onClick={onClose} className={buttonStyles('secondary', 'md')}>
            Close project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
