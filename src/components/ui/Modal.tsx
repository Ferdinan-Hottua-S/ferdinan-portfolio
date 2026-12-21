import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/presentation';

type ModalSize = 'md' | 'lg' | 'xl' | '2xl' | '3xl';

const SIZE_CLASSES: Record<ModalSize, string> = {
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
  '2xl': 'sm:max-w-5xl',
  '3xl': 'sm:max-w-6xl',
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

let scrollLockCount = 0;
let previousBodyOverflow = '';

function lockBodyScroll(): void {
  if (scrollLockCount === 0) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  scrollLockCount += 1;
}

function unlockBodyScroll(): void {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    document.body.style.overflow = previousBodyOverflow;
  }
}

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** id of the element that names the dialog (for screen readers). */
  labelledBy?: string;
  /** Fallback accessible name when no title element has an id. */
  ariaLabel?: string;
  size?: ModalSize;
  className?: string;
  /** Optional class for the scrolling content wrapper. */
  contentClassName?: string;
}

/**
 * Accessible, spring-animated modal built on a portal.
 *
 * - Closes on Escape and backdrop click.
 * - Locks page scrolling while open and restores it on close.
 * - Moves focus into the dialog, traps Tab/Shift+Tab, and returns focus to
 *   the trigger element when the dialog unmounts.
 * - Presents as a bottom sheet on small screens and a centred dialog on
 *   tablet and desktop.
 */
export function Modal({
  open,
  onClose,
  children,
  labelledBy,
  ariaLabel,
  size = 'xl',
  className,
  contentClassName,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockBodyScroll();

    const focusFirst = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const autofocusTarget = panel.querySelector<HTMLElement>('[data-autofocus]');
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      const target = autofocusTarget ?? focusable[0] ?? panel;
      target.focus({ preventScroll: true });
    };

    // Wait a frame so that exit animations of a previous dialog do not steal focus.
    const focusFrame = window.requestAnimationFrame(focusFirst);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null && !el.hasAttribute('disabled'),
      );

      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown, true);
      unlockBodyScroll();
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="modal-root"
          className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain"
          aria-live="polite"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.34 } }}
        >
          <motion.div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <div
            className="relative flex min-h-full items-end justify-center sm:items-center sm:p-6"
            onClick={onClose}
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={labelledBy}
              aria-label={labelledBy ? undefined : ariaLabel}
              tabIndex={-1}
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 44, scale: 0.965 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 26, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 310, damping: 30, mass: 0.9 }}
              className={cn(
                'relative z-10 flex max-h-[93dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] border border-silver-300 bg-white shadow-lift outline-none sm:max-h-[90dvh] sm:rounded-[1.75rem]',
                SIZE_CLASSES[size],
                className,
              )}
            >
              <div className={cn('flex min-h-0 flex-1 flex-col overflow-y-auto scroll-slim', contentClassName)}>
                {children}
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

interface ModalCloseButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
  /** Marks this control as the element that should receive initial focus. */
  autoFocus?: boolean;
}

/** Shared circular close button with a silver edge and cobalt hover. */
export function ModalCloseButton({
  onClick,
  label = 'Close dialog',
  className,
  autoFocus = false,
}: ModalCloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-autofocus={autoFocus ? '' : undefined}
      className={cn(
        'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-silver-300 bg-white text-navy-600 shadow-silver transition-colors hover:border-cobalt-700 hover:text-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2',
        className,
      )}
    >
      <X className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
}
