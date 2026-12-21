import { motion } from 'framer-motion';
import { CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { COMPETENCIES } from '../data/portfolioData';
import { cn, COMPETENCY_ICONS } from '../lib/presentation';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const LEVEL_STYLES: Record<string, string> = {
  Proficient: 'border-cobalt-200 bg-cobalt-50 text-cobalt-700',
  Developing: 'border-navy-200 bg-navy-50 text-navy-700',
  Foundational: 'border-silver-300 bg-white text-navy-600',
};

/**
 * Section 02 — technical competencies with a visual proficiency meter and
 * skill inventory.
 */
export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative overflow-hidden border-y border-silver-200 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_100%_0%,rgba(56,189,248,0.10)_0%,rgba(56,189,248,0)_70%),radial-gradient(40%_40%_at_0%_100%,rgba(14,165,233,0.06)_0%,rgba(14,165,233,0)_72%)]"
      />

      <div className="container-page relative">
        <SectionHeading
          index="02"
          eyebrow="Skills & Focus Areas"
          headingId="expertise-heading"
          title={
            <>
              A focused toolkit,
              <br />
              <span className="font-display text-[1.08em] font-normal italic text-cobalt-700">
                still expanding.
              </span>
            </>
          }
          lede="Four focus areas grounded in vocational software engineering study, industry-class training, and hands-on projects. Levels reflect current self-assessed confidence rather than formal certification."
          aside={
            <div className="inline-flex items-center gap-2.5 rounded-full border border-silver-300 bg-cream px-4 py-2.5 text-[12px] font-medium text-navy-600 shadow-silver">
              <SlidersHorizontal className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
              Self-assessed · Updated December 2026
            </div>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {COMPETENCIES.map((group, index) => {
            const Icon = COMPETENCY_ICONS[group.icon];
            return (
              <Reveal key={group.id} delay={(index % 2) * 0.08}>
                <article className="card-silver card-silver-hover group relative flex h-full flex-col overflow-hidden p-6 hover:-translate-y-1 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-1 -top-3 select-none font-display text-[6.5rem] leading-none text-navy-900/[0.045]"
                  >
                    0{index + 1}
                  </span>

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cobalt-200 bg-cobalt-50 text-cobalt-700 shadow-silver transition-all duration-300 group-hover:border-cobalt-700 group-hover:bg-cobalt-700 group-hover:text-white">
                      <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        'rounded-full border px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em]',
                        LEVEL_STYLES[group.level] ?? LEVEL_STYLES.Proficient,
                      )}
                    >
                      {group.level}
                    </span>
                  </div>

                  <h3 className="relative mt-5 text-[1.18rem] font-bold leading-snug tracking-[-0.02em] text-navy-900">
                    {group.title}
                  </h3>
                  <p className="relative mt-2.5 text-pretty text-[14px] leading-[1.75] text-navy-600">
                    {group.description}
                  </p>

                  <div className="relative mt-6">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-navy-400">
                        Self-assessed confidence
                      </span>
                      <span className="text-[11.5px] font-semibold text-navy-700">{group.level}</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`${group.title} proficiency`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={group.proficiency}
                      aria-valuetext={`${group.level} — ${group.proficiency} out of 100`}
                      className="h-1.5 w-full overflow-hidden rounded-full border border-silver-200 bg-navy-100"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${group.proficiency}%` }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 1.05, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-navy-900 via-cobalt-700 to-cobalt-400"
                      />
                    </div>
                  </div>

                  <ul className="relative mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-silver-300 bg-cream px-2.5 py-1.5 text-[12px] font-medium text-navy-700 transition-colors duration-200 group-hover:border-silver-400 group-hover:bg-white">
                          <CheckCircle2 className="h-3 w-3 text-cobalt-600" aria-hidden="true" />
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-silver-300 bg-cream/80 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-[13px] leading-relaxed text-navy-600">
              <span className="font-semibold text-navy-800">Working toolkit:</span> HTML5 · CSS3 ·
              JavaScript (ES6) · Vue.js (Basic) · Git &amp; GitHub · AI Prompt Engineering · UI/UX
              Design Fundamentals
            </p>
            <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-navy-400">
              Learning by building
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
