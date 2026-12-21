import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Printer,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { copyTextToClipboard } from '../lib/clipboard';
import { SOCIAL_ICONS } from '../lib/presentation';
import { buttonStyles } from './ui/Button';
import { Reveal } from './ui/Reveal';

type CopyState = 'idle' | 'copied' | 'error';

/**
 * Section 06 — contact panel and footer. Closes the page with a high-contrast
 * cobalt/navy panel for messages, CV download, and print export.
 */
export function ContactSection() {
  const [copyState, setCopyState] = useState<CopyState>('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2600);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const handleCopyEmail = async () => {
    const succeeded = await copyTextToClipboard(PROFILE.email);
    setCopyState(succeeded ? 'copied' : 'error');
  };

  const mailSubject = encodeURIComponent('Hello Ferdinan — portfolio enquiry');
  const mailBody = encodeURIComponent(
    `Hello Ferdinan,\n\nI came across your portfolio and would like to connect.\n\n- About me / organisation:\n- Opportunity or collaboration:\n- Timeline:\n\nThank you,\n`,
  );

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative bg-cream pb-14 pt-2 sm:pb-16">
      <div className="container-page">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-navy-800 bg-mesh-cobalt p-6 text-white shadow-lift sm:p-10 lg:p-14">
            {/* Ambient highlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-paper-grid bg-grid-28 opacity-[0.13] [mask-image:radial-gradient(70%_70%_at_30%_20%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.35)_0%,rgba(56,189,248,0)_68%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-5 hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent sm:block"
            />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
              {/* Invitation */}
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-cobalt-200">
                  <span className="text-cobalt-300/70">06</span>
                  <span aria-hidden="true" className="h-px w-7 bg-white/25" />
                  Contact
                </div>

                <h2
                  id="contact-heading"
                  className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.05] tracking-tightest text-white sm:text-[2.9rem] lg:text-[3.2rem]"
                >
                  Let’s learn, build,
                  <br />
                  <span className="font-display text-[1.08em] font-normal italic text-cobalt-200">
                    and grow together.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-pretty text-[15px] leading-[1.82] text-cobalt-50/80 sm:text-[15.5px]">
                  Based in Bandung and open to internships, junior developer opportunities, UI/UX
                  collaborations, and project conversations. Feel free to reach out by email or
                  connect on LinkedIn.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`}
                    className={buttonStyles('inverse', 'lg', 'group')}
                  >
                    <Mail className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
                    Send a message
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles('outline-inverse', 'lg')}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                    <span className="sr-only"> (PDF, opens in a new tab)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className={buttonStyles('outline-inverse', 'lg')}
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Print CV
                  </button>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-cobalt-200/60">
                    Direct
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[13.5px] font-semibold text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-cobalt-100 hover:decoration-cobalt-200"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy email address ${PROFILE.email}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-2.5 text-[11px] font-semibold text-cobalt-50 transition-colors hover:border-white/60 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                  >
                    {copyState === 'copied' ? (
                      <Check className="h-3.5 w-3.5 text-cobalt-200" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {copyState === 'copied' ? 'Copied' : 'Copy'}
                  </button>
                  <span role="status" aria-live="polite" className="text-[11.5px] text-cobalt-200">
                    {copyState === 'error' ? 'Clipboard unavailable — select the address to copy.' : ''}
                  </span>
                </div>
              </div>

              {/* Channels */}
              <div className="flex min-w-0 flex-col justify-center gap-2.5">
                {PROFILE.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon];
                  const external = social.href.startsWith('http');
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 backdrop-blur-sm transition-all duration-200 hover:border-cobalt-300/70 hover:bg-white/[0.11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors duration-200 group-hover:border-cobalt-300/50 group-hover:bg-cobalt-500/20">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-cobalt-200/70">
                            {social.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-white">
                            {social.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-cobalt-200/70 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}

                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 backdrop-blur-sm transition-all duration-200 hover:border-cobalt-300/70 hover:bg-white/[0.11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                      <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-cobalt-200/70">
                        Curriculum Vitae
                      </span>
                      <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-white">
                        Ferdinan-Hottua-Sinaga-CV.pdf
                      </span>
                    </span>
                  </span>
                  <Download
                    className="h-4 w-4 shrink-0 text-cobalt-200/70 transition-all duration-200 group-hover:translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3.5">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                      <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-cobalt-200/70">
                        Based in
                      </span>
                      <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-white">
                        Bandung, West Java, Indonesia
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt-100/80">
                    WIB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Footer */}
        <footer className="mt-8 flex flex-col gap-3 border-t border-silver-300 pt-6 text-[12px] text-navy-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-navy-400">
            <span>Bandung, Indonesia</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-silver-400" />
            <span>Last updated December 2026</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-silver-400" />
            <span>Built with React · TypeScript · Tailwind CSS</span>
          </p>
        </footer>
      </div>
    </section>
  );
}
