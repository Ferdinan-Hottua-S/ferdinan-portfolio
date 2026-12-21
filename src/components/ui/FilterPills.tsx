import { motion } from 'framer-motion';
import { cn } from '../../lib/presentation';
import type { FilterValue } from '../../types/portfolio';

interface FilterPillsProps<T extends string> {
  options: readonly FilterValue<T>[];
  value: FilterValue<T>;
  onChange: (value: FilterValue<T>) => void;
  /** Unique per filter group — drives Framer Motion's shared layout animation. */
  layoutId: string;
  counts?: Partial<Record<FilterValue<T>, number>>;
  ariaLabel: string;
  className?: string;
}

/**
 * Horizontal filter pills with a sliding active indicator powered by
 * Framer Motion's `layoutId`. Scrolls horizontally on narrow screens without
 * showing a scrollbar.
 */
export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  counts,
  ariaLabel,
  className,
}: FilterPillsProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'no-scrollbar flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-full border border-silver-300 bg-white/90 p-1.5 shadow-silver',
        className,
      )}
    >
      {options.map((option) => {
        const active = option === value;
        const count = counts?.[option];

        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            className={cn(
              'relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 sm:px-4 sm:text-[13px]',
              active ? 'text-white' : 'text-navy-600 hover:bg-cobalt-50 hover:text-navy-900',
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full border border-navy-900 bg-gradient-to-r from-navy-900 via-navy-800 to-cobalt-700 shadow-[0_12px_24px_-14px_rgba(15,23,42,0.8)]"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {option}
              {typeof count === 'number' ? (
                <span
                  className={cn(
                    'font-mono text-[10px] font-medium tabular-nums',
                    active ? 'text-cobalt-200' : 'text-navy-400',
                  )}
                >
                  {count}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
