import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Layers,
  MapPin,
} from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { cn } from '../lib/presentation';
import type { ExperienceEntry } from '../types/portfolio';
import { buttonStyles } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

function organizationMonogram(organization: string): string {
  const compact = organization.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return compact.slice(0, 2) || 'FS';
}

interface ExperienceCardProps {
  entry: ExperienceEntry;
  expanded: boolean;
  onToggle: () => void;
  index: number;
}

function ExperienceCard({ entry, expanded, onToggle, index }: ExperienceCardProps) {
  const panelId = `experience-panel-${entry.id}`;
  const monogram = organizationMonogram(entry.organization);

  return (
    <Reveal delay={Math.min(index * 0.06, 0.18)} y={18}>
      <div className="relative pl-8 sm:pl-11">
        {/* Timeline node */}
        <span
          aria-hidden="true"
          className={cn(
            'absolute left-0 top-7 z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-white shadow-[0_0_0_1px_#CBD5E1] transition-colors duration-300 sm:left-0.5',
            expanded
              ? 'bg-cobalt-600 shadow-[0_0_0_1px_#7DD3FC,0_0_0_5px_rgba(2,132,199,0.12)]'
              : 'bg-white',
          )}
        >
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full transition-colors duration-300',
              expanded ? 'bg-white' : 'bg-cobalt-600',
            )}
          />
        </span>

        <article
          className={cn(
            'card-silver overflow-hidden',
            expanded
              ? 'border-cobalt-700/55 shadow-lift'
              : 'hover:border-cobalt-700/45 hover:shadow-lift',
          )}
        >
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={panelId}
            className="group block w-full cursor-pointer p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt-600 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  {entry.current ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cobalt-200 bg-cobalt-50 px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-cobalt-700">
                      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-cobalt-500" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cobalt-600" />
                      </span>
                      Current role
                    </span>
                  ) : null}
                  <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-navy-500">
                    <Clock className="h-3.5 w-3.5 text-silver-500" aria-hidden="true" />
                    {entry.period}
                    <span aria-hidden="true" className="text-silver-400">
                      ·
                    </span>
                    <span className="text-cobalt-700">{entry.entryType}</span>
                  </span>
                </div>

                <h3 className="mt-3.5 text-balance text-[1.25rem] font-bold leading-snug tracking-[-0.022em] text-navy-900 transition-colors duration-200 group-hover:text-cobalt-800 sm:text-[1.4rem]">
                  {entry.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px]">
                  <span className="font-semibold text-cobalt-700">{entry.organization}</span>
                  {entry.location ? (
                    <span className="inline-flex items-center gap-1 text-navy-500">
                      <MapPin className="h-3.5 w-3.5 text-silver-500" aria-hidden="true" />
                      {entry.location}
                    </span>
                  ) : null}
                  <span className="rounded-md border border-silver-300 bg-cream px-2 py-0.5 text-[11px] font-medium text-navy-500">
                    {entry.entryType}
                  </span>
                </div>

                <p className="mt-4 max-w-[46rem] text-pretty text-[14.5px] leading-[1.78] text-navy-600">
                  {entry.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    'hidden h-12 w-12 items-center justify-center rounded-2xl border font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors duration-300 sm:flex',
                    expanded
                      ? 'border-cobalt-700 bg-cobalt-700 text-white'
                      : 'border-silver-300 bg-cream text-navy-600 group-hover:border-cobalt-600 group-hover:text-cobalt-700',
                  )}
                >
                  {monogram}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300',
                    expanded
                      ? 'border-cobalt-600 bg-cobalt-50 text-cobalt-700'
                      : 'border-silver-300 bg-white text-navy-500 group-hover:border-cobalt-600 group-hover:text-cobalt-700',
                  )}
                >
                  <ChevronDown
                    className={cn('h-4 w-4 transition-transform duration-300', expanded && 'rotate-180')}
                  />
                </span>
              </div>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-navy-400 transition-colors group-hover:text-cobalt-700">
              <span className="h-px w-5 bg-silver-300 transition-all duration-300 group-hover:w-8 group-hover:bg-cobalt-500" />
              {expanded ? 'Hide details' : 'View details'}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                id={panelId}
                key="panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="border-t border-silver-200 bg-cream/70 px-5 py-6 sm:px-7 sm:py-7">
                  {entry.highlights.length > 0 ? (
                    <div>
                      <h4 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800">
                        <CheckCircle2 className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
                        Highlights &amp; context
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {entry.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-[13.5px] leading-[1.7] text-navy-600"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full border border-cobalt-600 bg-cobalt-100"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {entry.focusAreas.length > 0 ? (
                    <div className="mt-6 border-t border-silver-200 pt-5">
                      <h4 className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-navy-400">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        Focus areas &amp; skills
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {entry.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="rounded-lg border border-silver-300 bg-white px-2.5 py-1.5 text-[12px] font-medium text-navy-700 transition-colors hover:border-cobalt-500 hover:text-cobalt-700"
                          >
                            {area}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {entry.link ? (
                    <div className="mt-6 border-t border-silver-200 pt-5">
                      <a
                        href={entry.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonStyles('secondary', 'sm')}
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                        {entry.link.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </article>
      </div>
    </Reveal>
  );
}

/**
 * Section 03 — interactive experience & milestones timeline. Each entry opens
 * into an inline panel with highlights, context, focus areas, and any related
 * certificate link.
 */
export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCE[0]?.id ?? null);

  const toggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative bg-cream py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Experience & Milestones"
          headingId="experience-heading"
          title={
            <>
              Stepping stones,
              <br />
              <span className="font-display text-[1.08em] font-normal italic text-cobalt-700">
                building forward.
              </span>
            </>
          }
          lede="Industry-class training, an internship, and two competition milestones — each one adding practical context to school-based software engineering study."
          aside={
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-silver-300 bg-white px-3.5 py-2 text-[12px] font-medium text-navy-600 shadow-silver">
                <Briefcase className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                {EXPERIENCE.length} milestones · training, internship &amp; awards
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-silver-300 bg-white px-3.5 py-2 text-[12px] font-medium text-navy-600 shadow-silver">
                <MapPin className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                Bandung, Indonesia
              </span>
            </div>
          }
        />

        <div className="relative mt-12 sm:mt-14">
          {/* Vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[10px] top-6 w-px bg-gradient-to-b from-cobalt-500 via-silver-300 to-silver-200 sm:left-[11px]"
          />

          <ol className="space-y-5 sm:space-y-6">
            {EXPERIENCE.map((entry, index) => (
              <li key={entry.id}>
                <ExperienceCard
                  entry={entry}
                  index={index}
                  expanded={expandedId === entry.id}
                  onToggle={() => toggle(entry.id)}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
