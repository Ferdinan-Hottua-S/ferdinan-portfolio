import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/presentation';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'subtle'
  | 'ghost'
  | 'inverse'
  | 'outline-inverse'
  | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const BASE_CLASSES =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold leading-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-navy-900 bg-navy-900 text-white shadow-[0_14px_30px_-16px_rgba(15,23,42,0.7)] hover:border-cobalt-700 hover:bg-cobalt-700 hover:shadow-glow',
  secondary:
    'border border-silver-300 bg-white text-navy-900 shadow-silver hover:border-cobalt-700 hover:text-cobalt-700 hover:shadow-[0_12px_28px_-20px_rgba(3,105,161,0.55)]',
  subtle:
    'border border-cobalt-200 bg-cobalt-50 text-cobalt-700 hover:border-cobalt-600 hover:bg-cobalt-100',
  ghost: 'border border-transparent bg-transparent text-navy-700 hover:bg-navy-100 hover:text-navy-900',
  inverse:
    'border border-white/25 bg-white text-navy-900 hover:border-white hover:bg-cobalt-50 hover:text-cobalt-800',
  'outline-inverse':
    'border border-white/25 bg-white/[0.06] text-white hover:border-white/70 hover:bg-white/[0.12] focus-visible:ring-cobalt-300 focus-visible:ring-offset-navy-900',
  danger:
    'border border-red-200 bg-white text-red-700 hover:border-red-400 hover:bg-red-50 focus-visible:ring-red-500',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[12.5px]',
  md: 'h-11 px-5 text-[13.5px]',
  lg: 'h-12 px-6 text-sm',
  icon: 'h-10 w-10 p-0',
};

export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, type = 'button', ...props },
  ref,
) {
  return (
    <button ref={ref} type={type} className={buttonStyles(variant, size, className)} {...props} />
  );
});
