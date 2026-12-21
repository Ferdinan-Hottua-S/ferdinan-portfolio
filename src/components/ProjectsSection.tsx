import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Filter, Layers } from 'lucide-react';
import { PROJECTS, PROJECT_FILTERS } from '../data/portfolioData';
import { cn, getProjectCategoryStyle, PROJECT_ICONS } from '../lib/presentation';
import type { FilterValue, Project, ProjectCategory } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { buttonStyles } from './ui/Button';
import { FilterPills } from './ui/FilterPills';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface ProjectCardProps {
  project: Project;
  onOpen: (id: string) => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const style = getProjectCategoryStyle(project.category);
  const Icon = PROJECT_ICONS[project.icon];
  const visibleTags = project.tags.slice(0, 3);
  const hiddenTagCount = project.tags.length - visibleTags.length;
  const metaLine = project.year ? `${project.projectType} · ${project.year}` : project.projectType;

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
        className={cn('absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r', style.bar)}
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border shadow-silver',
              style.iconTile,
            )}
          >
            <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-col items-end gap-1.5 text-right">
            <span
              className={cn(
                'inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em]',
                style.badge,
              )}
            >
              {project.category}
            </span>
            <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.13em] text-navy-400">
              {metaLine}
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.15em] text-navy-400">
            Role · {project.role}
          </span>
          {project.featured ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-cobalt-700">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cobalt-600" />
              Featured
            </span>
          ) : null}
        </div>

        <h3 className="mt-2.5 text-balance text-[1.18rem] font-bold leading-[1.3] tracking-[-0.022em] text-navy-900 transition-colors duration-200 group-hover:text-cobalt-800">
          {project.title}
        </h3>

        <p className="mt-3 text-pretty text-[13.5px] leading-[1.74] text-navy-600">{project.summary}</p>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-silver-200 bg-silver-200">
          <div className="bg-cream/80 px-3.5 py-3">
            <dd className="text-[0.98rem] font-bold leading-tight tracking-tight text-navy-900">
              {project.projectType}
            </dd>
            <dt className="mt-1.5 text-[9.5px] font-medium uppercase leading-snug tracking-[0.1em] text-navy-500">
              Project type
            </dt>
          </div>
          <div className="bg-cream/80 px-3.5 py-3">
            <dd className="text-[0.98rem] font-bold leading-tight tracking-tight text-navy-900">
              {project.role}
            </dd>
            <dt className="mt-1.5 text-[9.5px] font-medium uppercase leading-snug tracking-[0.1em] text-navy-500">
              Role
            </dt>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-silver-300 bg-white px-2 py-1 text-[11px] font-medium text-navy-600"
            >
              {tag}
            </span>
          ))}
          {hiddenTagCount > 0 ? (
            <span className="rounded-md border border-dashed border-silver-300 px-2 py-1 text-[11px] font-medium text-navy-400">
              +{hiddenTagCount} more
            </span>
          ) : null}
        </div>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => onOpen(project.id)}
            aria-label={`Open project details: ${project.title}`}
            className={buttonStyles('secondary', 'md', 'group/btn w-full justify-between')}
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
              Inspect project
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-navy-500 transition-all duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 group-hover/btn:text-cobalt-700"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Section 04 — filterable project matrix. Cards animate with layout transitions
 * on filter change, and each opens a detailed project dossier.
 */
export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue<ProjectCategory>>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const counts = useMemo<Record<FilterValue<ProjectCategory>, number>>(() => {
    const next = { All: PROJECTS.length } as Record<FilterValue<ProjectCategory>, number>;
    for (const category of PROJECT_FILTERS) {
      if (category !== 'All') {
        next[category] = PROJECTS.filter((project) => project.category === category).length;
      }
    }
    return next;
  }, []);

  const filteredProjects = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter],
  );

  const selectedProject = useMemo(
    () => PROJECTS.find((project) => project.id === selectedId) ?? null,
    [selectedId],
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-y border-silver-200 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_40%_at_0%_0%,rgba(56,189,248,0.10)_0%,rgba(56,189,248,0)_72%),radial-gradient(42%_38%_at_100%_100%,rgba(14,165,233,0.07)_0%,rgba(14,165,233,0)_72%)]"
      />

      <div className="container-page relative">
        <SectionHeading
          index="04"
          eyebrow="Selected Projects"
          headingId="projects-heading"
          title={
            <>
              Selected work,
              <br />
              <span className="font-display text-[1.08em] font-normal italic text-cobalt-700">
                built to be useful.
              </span>
            </>
          }
          lede="Two hands-on projects: an IoT concept for an automated, adaptive gathering area and a web-based TKA learning application recognised with 1st Place in UI/UX at FUSE POLMAN 2025."
          aside={
            <div className="inline-flex items-center gap-2.5 rounded-full border border-silver-300 bg-cream px-4 py-2.5 text-[12px] font-medium text-navy-600 shadow-silver">
              <Layers className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
              {PROJECTS.length} projects · IoT &amp; web
            </div>
          }
        />

        <Reveal delay={0.08} className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterPills
            options={PROJECT_FILTERS}
            value={filter}
            onChange={setFilter}
            layoutId="project-filter-indicator"
            counts={counts}
            ariaLabel="Filter projects by category"
          />
          <p className="flex items-center gap-2 text-[12.5px] text-navy-500" aria-live="polite">
            <Filter className="h-3.5 w-3.5 text-silver-500" aria-hidden="true" />
            Showing{' '}
            <span className="font-semibold text-navy-800">
              {filteredProjects.length} of {PROJECTS.length}
            </span>{' '}
            projects
          </p>
        </Reveal>

        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelectedId} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedId(null)} />
    </section>
  );
}
