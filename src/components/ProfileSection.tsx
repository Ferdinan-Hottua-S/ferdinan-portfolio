import { Award, BookOpen, Contact, GraduationCap, Landmark, MapPin, Quote } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { cn, PERSONAL_ICONS } from '../lib/presentation';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/**
 * Section 01 — formal biography, personal particulars (following Indonesian
 * CV conventions), and academic / training history.
 */
export function ProfileSection() {
  const [leadParagraph, ...supportingParagraphs] = PROFILE.biography;

  return (
    <section aria-labelledby="profile-heading" className="relative bg-cream py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Sticky section heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                eyebrow="Professional Profile"
                headingId="profile-heading"
                title={
                  <>
                    Formal training,
                    <br />
                    <span className="font-display text-[1.08em] font-normal italic text-cobalt-700">
                      hands-on momentum.
                    </span>
                  </>
                }
              />

              <Reveal delay={0.12} className="mt-8">
                <figure className="card-silver mesh-panel relative overflow-hidden p-6">
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-5 font-display text-[5.5rem] leading-none text-cobalt-700/10"
                  >
                    &rdquo;
                  </span>
                  <Quote className="h-5 w-5 text-cobalt-700" aria-hidden="true" />
                  <blockquote className="mt-4 text-pretty text-[16.5px] font-medium leading-[1.65] tracking-[-0.01em] text-navy-800">
                    I learn best by building — turning programming logic and user empathy into
                    clear, useful digital experiences.
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-silver-200 pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy-900 bg-navy-900 font-mono text-[10px] font-semibold text-white">
                      {PROFILE.initials}
                    </span>
                    <span>
                      <span className="block text-[12.5px] font-bold text-navy-900">{PROFILE.name}</span>
                      <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.15em] text-navy-500">
                        Learning approach
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          {/* Narrative + particulars */}
          <div className="lg:col-span-8 lg:pt-1">
            <Reveal>
              <p className="text-pretty text-[1.15rem] font-medium leading-[1.65] tracking-[-0.012em] text-navy-800 sm:text-[1.3rem]">
                {leadParagraph}
              </p>
            </Reveal>

            <div className="mt-6 space-y-5">
              {supportingParagraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 32)} delay={0.06 * (index + 1)}>
                  <p className="text-pretty text-[15px] leading-[1.85] text-navy-600 sm:text-[15.5px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12} className="mt-10">
              <div className="card-silver overflow-hidden">
                <div className="mesh-panel flex flex-wrap items-center justify-between gap-3 border-b border-silver-200 px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cobalt-200 bg-white text-cobalt-700 shadow-silver">
                      <Contact className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[14.5px] font-bold tracking-[-0.01em] text-navy-900">
                        Personal Particulars
                      </h3>
                      <p className="mt-0.5 text-[11.5px] text-navy-500">
                        Formal CV record · Indonesian and international convention
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-silver-300 bg-white px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-navy-500">
                    Curriculum Vitae
                  </span>
                </div>

                <dl className="grid sm:grid-cols-2">
                  {PROFILE.particularities.map((item, index) => {
                    const Icon = PERSONAL_ICONS[item.icon];
                    return (
                      <div
                        key={item.label}
                        className={cn(
                          'flex items-start gap-3.5 border-silver-200 px-5 py-4 sm:px-6',
                          index < PROFILE.particularities.length - 1 && 'border-b',
                          index === PROFILE.particularities.length - 2 && 'sm:border-b-0',
                          index % 2 === 0 && 'sm:border-r',
                        )}
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-silver-300 bg-navy-50 text-navy-600">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <dt className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-navy-400">
                            {item.label}
                          </dt>
                          <dd className="mt-1 break-words text-[13.5px] font-semibold leading-snug text-navy-800">
                            {item.value}
                          </dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Education */}
        <div className="mt-20 sm:mt-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="eyebrow">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Riwayat Pendidikan · Education
              </div>
              <h3 className="mt-4 text-balance text-[1.7rem] font-bold leading-[1.15] tracking-tightest text-navy-900 sm:text-[2rem]">
                Academic foundation
              </h3>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-navy-500">
              Vocational software engineering study at SMK Yadika Soreang, complemented by a
              six-month industry class program at NEXT IT.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-6">
            {EDUCATION.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.1}>
                <article className="card-silver card-silver-hover group flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cobalt-200 bg-cobalt-50 text-cobalt-700 shadow-silver transition-colors duration-300 group-hover:border-cobalt-700 group-hover:bg-cobalt-700 group-hover:text-white">
                      <GraduationCap className="h-[22px] w-[22px]" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-silver-300 bg-cream px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-navy-500">
                      {entry.period}
                    </span>
                  </div>

                  <h4 className="mt-5 text-pretty text-[1.2rem] font-bold leading-snug tracking-[-0.02em] text-navy-900">
                    {entry.degree}
                  </h4>
                  <p className="mt-1.5 text-[13.5px] font-medium text-cobalt-700">{entry.concentration}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-navy-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Landmark className="h-3.5 w-3.5 text-navy-400" aria-hidden="true" />
                      {entry.institution}
                    </span>
                    {entry.location ? (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-navy-400" aria-hidden="true" />
                        {entry.location}
                      </span>
                    ) : null}
                  </div>

                  {entry.gpa || entry.distinction ? (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {entry.gpa ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-silver-300 bg-navy-50 px-3 py-1.5 text-[11.5px] font-semibold text-navy-700">
                          <Award className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                          GPA {entry.gpa}
                        </span>
                      ) : null}
                      {entry.distinction ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cobalt-200 bg-cobalt-50 px-3 py-1.5 text-[11.5px] font-semibold text-cobalt-700">
                          {entry.distinction}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  {entry.description ? (
                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-silver-200 bg-cream/70 p-4">
                      <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-700" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-navy-400">
                          Program focus
                        </p>
                        <p className="mt-1 text-[13px] font-medium leading-relaxed text-navy-700">
                          {entry.description}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
