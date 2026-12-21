import type { ReactNode } from 'react';
import { cn } from '../../lib/presentation';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  /** Optional id applied to the <h2> so sections can reference it via aria-labelledby. */
  headingId?: string;
  /** Optional element rendered on the same row as the heading on desktop. */
  aside?: ReactNode;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  align = 'left',
  className,
  headingId,
  aside,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between',
        centered && 'items-center text-center lg:flex-col lg:items-center',
        className,
      )}
    >
      <Reveal className={cn('max-w-3xl', centered && 'mx-auto')}>
        <div className={cn('eyebrow', centered && 'justify-center')}>
          <span className="text-silver-500">{index}</span>
          <span aria-hidden="true" className="h-px w-7 bg-silver-300" />
          <span>{eyebrow}</span>
        </div>
        <h2
          id={headingId}
          className="mt-4 text-balance text-[2rem] font-bold leading-[1.08] tracking-tightest text-navy-900 sm:text-[2.6rem] lg:text-[2.9rem]"
        >
          {title}
        </h2>
        {lede ? (
          <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-[1.8] text-navy-600 sm:text-base">
            {lede}
          </p>
        ) : null}
      </Reveal>
      {aside ? <Reveal delay={0.1} className="shrink-0">{aside}</Reveal> : null}
    </div>
  );
}
