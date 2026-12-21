import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Printer, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { cn } from '../lib/presentation';
import { Button, buttonStyles } from './ui/Button';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const handlePrint = () => {
    setMenuOpen(false);
    window.print();
  };

  return (
    <header className="glass-header fixed inset-x-0 top-0 z-[60] border-b border-silver-300/80">
      <div className="container-page flex h-[74px] items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#profile"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-4"
          aria-label={`${PROFILE.name} — back to top`}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-navy-900 bg-navy-900 font-mono text-[12px] font-semibold tracking-[0.08em] text-white shadow-[inset_0_0_0_1px_rgba(203,213,225,0.35)] transition-colors duration-300 group-hover:border-cobalt-700 group-hover:bg-cobalt-700">
            {PROFILE.initials}
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-cobalt-400"
            />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-[13.5px] font-bold tracking-[-0.01em] text-navy-900">
              {PROFILE.name}
            </span>
            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-navy-500">
              Logical Programming · Web · UI/UX
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-silver-300 bg-white/75 p-1.5 shadow-silver lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200',
                  isActive ? 'text-cobalt-700' : 'text-navy-600 hover:text-navy-900',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full border border-cobalt-200 bg-cobalt-50"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handlePrint}
            className="hidden sm:inline-flex"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print CV
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-silver-300 bg-white text-navy-800 transition-colors hover:border-cobalt-700 hover:text-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav"
            key="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-silver-300/80 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-colors',
                      isActive
                        ? 'border-cobalt-200 bg-cobalt-50 text-cobalt-700'
                        : 'border-transparent text-navy-700 hover:border-silver-300 hover:bg-navy-50',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-medium text-silver-500">{item.index}</span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-silver-400" aria-hidden="true" />
                  </a>
                );
              })}
              <button
                type="button"
                onClick={handlePrint}
                className={buttonStyles('primary', 'md', 'mt-3 w-full')}
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print CV / Save as PDF
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
