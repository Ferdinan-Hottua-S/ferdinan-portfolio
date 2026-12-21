import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, PointerEvent as ReactPointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  Download,
  Image as ImageIcon,
  Link2,
  MapPin,
  Upload,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { loadLocalImage } from '../lib/image';
import { cn, SOCIAL_ICONS } from '../lib/presentation';
import type { PhotoSelection } from '../types/portfolio';
import { buttonStyles } from './ui/Button';

interface HeroProps {
  photo: PhotoSelection;
  onPhotoChange: (selection: PhotoSelection) => void;
  credentialCount: number;
}

interface PhotoNotice {
  tone: 'error' | 'success';
  message: string;
}

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

function isAcceptableImageUrl(value: string): boolean {
  return /^(https?:\/\/|data:image\/|\/)/i.test(value.trim());
}

export function Hero({ photo, onPhotoChange, credentialCount }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  /* ------------------------- Ambient scroll parallax ------------------------ */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const ambientY = useTransform(scrollYProgress, [0, 1], ['0%', '34%']);
  const ambientScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const ambientOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  /* ------------------------------ Tilt values ----------------------------- */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 210, damping: 22, mass: 0.7 });
  const rotateY = useSpring(tiltY, { stiffness: 210, damping: 22, mass: 0.7 });
  const glareX = useMotionValue(46);
  const glareY = useMotionValue(28);
  const glare = useMotionTemplate`radial-gradient(460px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.34), rgba(255,255,255,0) 62%)`;
  const [isHovered, setIsHovered] = useState(false);

  /* ----------------------------- Photo source ----------------------------- */
  const preset =
    PROFILE.photoPresets.find((candidate) => candidate.id === photo.value) ?? PROFILE.photoPresets[0];
  const resolvedSrc = photo.mode === 'preset' ? preset.url : photo.value;
  const activeLabel =
    photo.mode === 'preset' ? preset.label : photo.mode === 'local' ? 'Local upload' : 'Custom URL';

  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const imageError = !resolvedSrc || failedSrc === resolvedSrc;
  const imageLoaded = loadedSrc === resolvedSrc && !imageError;

  const [urlOpen, setUrlOpen] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');
  const [notice, setNotice] = useState<PhotoNotice | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') setIsHovered(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;
    tiltY.set((relativeX - 0.5) * 9);
    tiltX.set((0.5 - relativeY) * 9);
    glareX.set(relativeX * 100);
    glareY.set(relativeY * 100);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
    glareX.set(46);
    glareY.set(28);
    setIsHovered(false);
  };

  const handlePresetSelect = (presetId: string) => {
    onPhotoChange({ mode: 'preset', value: presetId });
    setUrlOpen(false);
    setNotice(null);
  };

  const handleToggleUrl = () => {
    const next = !urlOpen;
    if (next) {
      if (photo.mode === 'custom') setUrlDraft(photo.value);
      else if (photo.mode === 'preset') setUrlDraft(preset.url);
      else setUrlDraft('');
      setNotice(null);
    }
    setUrlOpen(next);
  };

  const handleUrlSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const candidate = urlDraft.trim();
    if (!isAcceptableImageUrl(candidate)) {
      setNotice({
        tone: 'error',
        message: 'Enter a valid image URL starting with https://, http://, or /.',
      });
      return;
    }
    onPhotoChange({ mode: 'custom', value: candidate });
    setUrlOpen(false);
    setNotice({ tone: 'success', message: 'Custom portrait URL applied.' });
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const dataUrl = await loadLocalImage(file);
      onPhotoChange({ mode: 'local', value: dataUrl });
      setUrlOpen(false);
      setNotice({ tone: 'success', message: 'Local portrait preview applied.' });
    } catch (error) {
      setNotice({
        tone: 'error',
        message: error instanceof Error ? error.message : 'The selected image could not be loaded.',
      });
    }
  };

  const pendingAnimation = !prefersReducedMotion;

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="mesh-bright relative isolate overflow-hidden pt-[74px]"
    >
      {/* Parallax ambient mesh */}
      <motion.div
        aria-hidden="true"
        style={{ y: ambientY, scale: ambientScale, opacity: ambientOpacity }}
        className="pointer-events-none absolute inset-x-0 -top-48 h-[900px]"
      >
        <div className="absolute -left-[12%] top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.16)_0%,rgba(14,165,233,0)_68%)]" />
        <div className="absolute right-[-10%] top-0 h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.22)_0%,rgba(56,189,248,0)_66%)]" />
        <div className="absolute left-[34%] top-[380px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.10)_0%,rgba(2,132,199,0)_70%)]" />
      </motion.div>

      {/* Architectural grid */}
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 bg-paper-grid bg-grid-28 opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.35)_58%,transparent_92%)]"
      />

      <div className="container-page relative pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-[4.75rem]">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-10 xl:gap-16">
          {/* Copy column */}
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="relative z-10">
            <motion.div variants={itemVariants}>
              <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-silver-300 bg-white/85 py-1.5 pl-2.5 pr-4 text-left text-[12px] font-medium leading-snug text-navy-600 shadow-silver backdrop-blur">
                <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-cobalt-500" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cobalt-600" />
                </span>
                {PROFILE.availability}
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="mt-7 text-balance text-[2.85rem] font-bold leading-[0.98] tracking-tightest text-navy-900 sm:text-[3.9rem] lg:text-[3.75rem] xl:text-[4.6rem]"
            >
              Ferdinan
              <span className="mt-1 block font-display text-[1.12em] font-normal italic leading-[0.94] tracking-[-0.03em] text-cobalt-700">
                Hottua Sinaga
              </span>
            </motion.h1>

            <motion.div variants={itemVariants} className="mt-7 flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-1 hidden h-[3.35rem] w-[3px] shrink-0 rounded-full bg-gradient-to-b from-cobalt-600 via-cobalt-400 to-transparent sm:block"
              />
              <div>
                <p className="text-[1.08rem] font-semibold leading-snug tracking-[-0.01em] text-navy-800 sm:text-[1.25rem]">
                  {PROFILE.title}
                </p>
                <p className="mt-2 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.15em] text-navy-500 sm:text-[11px]">
                  {PROFILE.discipline}
                </p>
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-[38rem] text-pretty text-[15.5px] leading-[1.82] text-navy-600 sm:text-base"
            >
              {PROFILE.executiveSummary}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles('primary', 'lg', 'group')}
              >
                <Download
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Download CV
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
              <a href="#certificates" className={buttonStyles('secondary', 'lg', 'group')}>
                <BadgeCheck className="h-[18px] w-[18px] text-cobalt-700" aria-hidden="true" />
                Inspect credentials
                <span className="font-mono text-[11px] font-medium text-navy-400">
                  {String(credentialCount).padStart(2, '0')}
                </span>
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-navy-400">
                Connect
              </span>
              <span aria-hidden="true" className="hidden h-px w-8 bg-silver-300 sm:block" />
              <div className="flex items-center gap-2">
                {PROFILE.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                      aria-label={`${social.label}: ${social.handle}`}
                      title={`${social.label} — ${social.handle}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-silver-300 bg-white text-navy-600 shadow-silver transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt-700 hover:text-cobalt-700"
                    >
                      <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy-600 underline decoration-silver-300 decoration-1 underline-offset-4 transition-colors hover:text-cobalt-700 hover:decoration-cobalt-600"
              >
                {PROFILE.email}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <div className="relative isolate mx-auto w-full max-w-[420px] lg:max-w-[438px]">
              {/* Offset silver plates */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[2.35rem] bg-[radial-gradient(circle_at_70%_20%,rgba(56,189,248,0.22),rgba(56,189,248,0)_62%)] blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[2rem] border border-silver-300/90 bg-white/45"
              />
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 -z-10 h-24 w-24 rounded-tl-[2rem] border-l border-t border-cobalt-300/70"
              />

              {/* 3D tilt frame */}
              <motion.div
                onPointerEnter={handlePointerEnter}
                onPointerMove={handlePointerMove}
                onPointerLeave={resetTilt}
                style={{ rotateX, rotateY, transformPerspective: 1150 }}
                className={cn(
                  'preserve-3d relative rounded-[2rem] border bg-white p-2.5 transition-[border-color,box-shadow] duration-300 will-change-transform',
                  isHovered
                    ? 'border-cobalt-700/70 shadow-lift'
                    : 'border-silver-300 shadow-silver-lg',
                )}
              >
                {/* Portrait surface */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-silver-200 bg-silver-100">
                  <AnimatePresence mode="wait" initial={false}>
                    {imageError ? (
                      <motion.div
                        key="portrait-fallback"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mesh-panel absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
                      >
                        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-silver-300 bg-white font-display text-5xl italic text-cobalt-700 shadow-card">
                          {PROFILE.initials}
                        </div>
                        <p className="mt-6 text-sm font-semibold text-navy-800">
                          Portrait preview unavailable
                        </p>
                        <p className="mt-1.5 max-w-[15rem] text-xs leading-relaxed text-navy-500">
                          Choose a local image from your device or apply a different portrait URL below.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.img
                        key={resolvedSrc}
                        src={resolvedSrc}
                        alt={photo.mode === 'preset' ? preset.alt : `Portrait preview of ${PROFILE.name}`}
                        draggable={false}
                        onLoad={() => setLoadedSrc(resolvedSrc)}
                        onError={() => setFailedSrc(resolvedSrc)}
                        initial={{ opacity: 0, scale: 1.035 }}
                        animate={{ opacity: imageLoaded ? 1 : 0, scale: imageLoaded ? 1 : 1.035 }}
                        exit={{ opacity: 0, transition: { duration: 0.16 } }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 h-full w-full select-none object-cover object-[50%_24%]"
                      />
                    )}
                  </AnimatePresence>

                  {/* Loading shimmer */}
                  {!imageError && !imageLoaded ? (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,#EEF2F7_8%,#FFFFFF_22%,#EEF2F7_36%)] bg-[length:200%_100%]"
                    />
                  ) : null}

                  {/* Soft vignette for caption legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy-950/65 via-navy-950/15 to-transparent"
                  />

                  {/* Moving glare */}
                  <motion.div
                    aria-hidden="true"
                    style={{ background: glare }}
                    className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light"
                  />

                  {/* Photo source chip */}
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/85 px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-navy-700 shadow-silver backdrop-blur-md">
                    <Camera className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                    {activeLabel}
                  </div>

                  {/* Caption plate */}
                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 rounded-2xl border border-white/35 bg-navy-950/55 px-4 py-3 text-white shadow-[0_18px_40px_-22px_rgba(2,6,23,0.9)] backdrop-blur-md">
                    <div className="min-w-0">
                      <p className="truncate text-[14.5px] font-semibold tracking-[-0.01em]">
                        {PROFILE.name}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-cobalt-100/90">{PROFILE.title}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/90">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      Bandung
                    </span>
                  </div>
                </div>

                {/* Photo switcher dock */}
                <div className="relative mt-2.5 rounded-[1.25rem] border border-silver-300 bg-cream/80 px-2 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="ml-1 mr-0.5 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-navy-400 sm:inline">
                      Photo
                    </span>

                    {PROFILE.photoPresets.map((candidate) => {
                      const active = photo.mode === 'preset' && preset.id === candidate.id;
                      return (
                        <button
                          key={candidate.id}
                          type="button"
                          onClick={() => handlePresetSelect(candidate.id)}
                          aria-pressed={active}
                          aria-label={`Use ${candidate.label} portrait URL`}
                          title={`${candidate.label} — remote URL`}
                          className={cn(
                            'relative h-8 w-8 overflow-hidden rounded-[10px] border bg-silver-100 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2',
                            active
                              ? 'border-cobalt-600 ring-2 ring-cobalt-600/25'
                              : 'border-silver-300 opacity-80 hover:border-cobalt-600 hover:opacity-100',
                          )}
                        >
                          <img
                            src={candidate.url}
                            alt=""
                            loading="lazy"
                            draggable={false}
                            className="h-full w-full object-cover object-top"
                          />
                        </button>
                      );
                    })}

                    <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-silver-300" />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Upload a local portrait image"
                      aria-pressed={photo.mode === 'local'}
                      title="Upload from this device"
                      className={cn(
                        'inline-flex h-8 w-8 items-center justify-center rounded-[10px] border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2',
                        photo.mode === 'local'
                          ? 'border-cobalt-600 bg-cobalt-50 text-cobalt-700 ring-2 ring-cobalt-600/20'
                          : 'border-silver-300 bg-white text-navy-500 hover:border-cobalt-600 hover:text-cobalt-700',
                      )}
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                      tabIndex={-1}
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      onClick={handleToggleUrl}
                      aria-label="Set portrait from an image URL"
                      aria-expanded={urlOpen}
                      aria-controls="photo-url-panel"
                      aria-pressed={photo.mode === 'custom'}
                      title="Use an image URL"
                      className={cn(
                        'inline-flex h-8 w-8 items-center justify-center rounded-[10px] border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2',
                        urlOpen || photo.mode === 'custom'
                          ? 'border-cobalt-600 bg-cobalt-50 text-cobalt-700 ring-2 ring-cobalt-600/20'
                          : 'border-silver-300 bg-white text-navy-500 hover:border-cobalt-600 hover:text-cobalt-700',
                      )}
                    >
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <span className="ml-auto flex min-w-0 items-center gap-1.5 pl-1 text-right">
                      <ImageIcon className="hidden h-3 w-3 shrink-0 text-silver-500 sm:block" aria-hidden="true" />
                      <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.1em] text-navy-500">
                        {activeLabel}
                      </span>
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {urlOpen ? (
                      <motion.form
                        id="photo-url-panel"
                        key="url-panel"
                        onSubmit={handleUrlSubmit}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 flex items-center gap-2 border-t border-silver-200 px-1 pt-2.5">
                          <label htmlFor="photo-url-input" className="sr-only">
                            Portrait image URL
                          </label>
                          <input
                            id="photo-url-input"
                            type="text"
                            inputMode="url"
                            value={urlDraft}
                            onChange={(event) => setUrlDraft(event.target.value)}
                            placeholder="https://example.com/portrait.jpg"
                            className="h-9 min-w-0 flex-1 rounded-xl border border-silver-300 bg-white px-3 text-[12.5px] text-navy-800 placeholder:text-navy-400 focus:border-cobalt-600 focus:outline-none focus:ring-4 focus:ring-cobalt-600/15"
                          />
                          <button
                            type="submit"
                            className="h-9 shrink-0 rounded-xl border border-navy-900 bg-navy-900 px-3.5 text-[12px] font-semibold text-white transition-colors hover:border-cobalt-700 hover:bg-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2"
                          >
                            Apply
                          </button>
                        </div>
                      </motion.form>
                    ) : null}
                  </AnimatePresence>

                  <AnimatePresence initial={false}>
                    {notice ? (
                      <motion.p
                        key={`${notice.tone}-${notice.message}`}
                        role={notice.tone === 'error' ? 'alert' : 'status'}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className={cn(
                          'overflow-hidden px-1 text-[11.5px] font-medium leading-relaxed',
                          notice.tone === 'error' ? 'text-red-700' : 'text-cobalt-700',
                        )}
                      >
                        <span className="mt-2 flex items-start gap-1.5 border-t border-silver-200 pt-2">
                          {notice.tone === 'error' ? (
                            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                          ) : (
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                          {notice.message}
                        </span>
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Floating credential badge */}
              <motion.div
                aria-hidden="true"
                animate={pendingAnimation ? { y: [0, -8, 0] } : undefined}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-5 z-20 hidden items-center gap-3 rounded-2xl border border-silver-300 bg-white/95 px-4 py-3 shadow-lift backdrop-blur xl:flex"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt-sheen text-white shadow-[0_10px_20px_-10px_rgba(2,132,199,0.8)]">
                  <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-navy-400">
                    Credential register
                  </span>
                  <span className="mt-0.5 block text-[13px] font-bold text-navy-900">
                    {credentialCount} {credentialCount === 1 ? 'credential' : 'credentials'} on file
                  </span>
                </span>
              </motion.div>

              {/* Floating location badge */}
              <motion.div
                aria-hidden="true"
                animate={pendingAnimation ? { y: [0, 7, 0] } : undefined}
                transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -right-5 top-16 z-20 hidden items-center gap-2.5 rounded-2xl border border-silver-300 bg-white/95 px-3.5 py-2.5 shadow-lift backdrop-blur xl:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cobalt-200 bg-cobalt-50 text-cobalt-700">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-navy-400">
                    Based in
                  </span>
                  <span className="mt-0.5 block text-[12.5px] font-bold text-navy-900">Bandung · WIB (GMT+7)</span>
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Executive metrics strip */}
        <motion.dl
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-silver-300 bg-silver-200 shadow-card sm:mt-20 lg:grid-cols-4"
        >
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="group flex flex-col bg-white px-5 py-5 transition-colors duration-300 hover:bg-cobalt-50/50 sm:px-7 sm:py-6"
            >
              <dt className="order-2 mt-1.5 text-[11px] font-medium uppercase leading-relaxed tracking-[0.12em] text-navy-500">
                {stat.label}
              </dt>
              <dd className="order-1 text-[1.75rem] font-bold leading-none tracking-tightest text-navy-900 tabular-nums sm:text-[2.1rem]">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Blend into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-cream"
      />
    </section>
  );
}
