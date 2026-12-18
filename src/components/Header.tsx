import { useEffect, useRef } from 'react';
import { Contrast, Menu, Moon, Phone, Plus, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../data/storeData';

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  drawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
}

const NAV_LINKS = [
  { href: '#branches', label: 'Branches', drawerLabel: 'Our 3 Locations' },
  { href: '#doctors', label: 'Doctors', drawerLabel: 'Visiting Doctors (14)' },
  { href: '#diagnostics', label: 'Diagnostics', drawerLabel: 'Verma Diagnostics & Lab' },
  { href: '#gallery', label: 'Photos', drawerLabel: 'Shop Photos' },
  { href: '#contact', label: 'Contact', drawerLabel: 'Book Appointment / Call' },
];

const THEME_OPTIONS: { value: ThemeMode; label: string; title: string }[] = [
  { value: 'balanced', label: 'Balanced', title: 'Balanced tonal theme (hybrid)' },
  { value: 'dusk', label: 'Dusk', title: 'Dusk dark tonal theme' },
  { value: 'daylight', label: 'Daylight', title: 'Daylight tonal theme' },
];

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === 'dusk') return <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  if (mode === 'daylight') return <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  return <Contrast className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export function Header({
  theme,
  onThemeChange,
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
}: HeaderProps) {
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (drawerOpen) {
      wasOpenRef.current = true;
      closeBtnRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      openBtnRef.current?.focus();
    }
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-10 h-16 bg-md-surface-dark/95 backdrop-blur-md border-b border-md-outline-dark text-md-on-dark band-dark">
        <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
            aria-label="M/s Gayatri Medical Store — Back to top"
          >
            <span className="w-9 h-9 rounded-xl bg-md-primary-on-dark text-md-on-primary-dark grid place-items-center shrink-0 transition-transform duration-150 group-hover:scale-[1.03]">
              <Plus className="w-5 h-5 stroke-[2.75]" aria-hidden="true" />
            </span>
            <span className="font-display font-bold text-base sm:text-[1.05rem] tracking-tight text-md-on-dark">
              Gayatri Medical Store
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-md-on-dark-muted hover:text-md-on-dark hover:bg-md-surface-dark-2 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center h-10 px-4 rounded-full bg-md-primary-on-dark text-md-on-primary-dark hover:bg-md-primary-on-dark-hover text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Book Slot
            </a>
            <button
              ref={openBtnRef}
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileDrawer"
              className="md:hidden w-11 h-11 rounded-full border border-md-outline-dark bg-md-surface-dark-2 text-md-on-dark hover:bg-md-surface-dark-3 inline-flex items-center justify-center transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 z-30 bg-[#08100e]/65 backdrop-blur-[2px] transition-opacity duration-200 md:hidden ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
        onClick={onCloseDrawer}
      />

      {/* Mobile Drawer */}
      <aside
        id="mobileDrawer"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
        className={`fixed top-0 right-0 bottom-0 z-40 w-[min(320px,86vw)] bg-md-surface-dark border-l border-md-outline-dark text-md-on-dark p-6 flex flex-col gap-6 shadow-m3-lg transition-transform duration-200 ease-out md:hidden band-dark ${
          drawerOpen ? 'translate-x-0 visible' : 'translate-x-full invisible'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <strong className="font-display text-base font-bold text-md-on-dark">
            Gayatri Medical Group
          </strong>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onCloseDrawer}
            aria-label="Close menu"
            className="w-11 h-11 rounded-full border border-md-outline-dark bg-md-surface-dark-2 text-md-on-dark hover:bg-md-surface-dark-3 inline-flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col gap-1.5" aria-label="Mobile primary links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onCloseDrawer}
              className="px-4 py-3 rounded-xl text-[0.95rem] font-medium text-md-on-dark-muted hover:text-md-on-dark hover:bg-md-surface-dark-2 transition-colors min-h-[44px] flex items-center"
            >
              {link.drawerLabel}
            </a>
          ))}
        </nav>

        <div className="border-t border-md-outline-dark pt-4">
          <span className="block text-xs font-semibold uppercase tracking-wider text-md-on-dark-muted mb-2.5">
            Surface Tone
          </span>
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-md-surface-dark-2 border border-md-outline-dark" role="group" aria-label="Surface tone">
            {THEME_OPTIONS.map((opt) => {
              const active = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onThemeChange(opt.value)}
                  aria-pressed={active}
                  title={opt.title}
                  className={`h-9 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-md-primary-on-dark text-md-on-primary-dark'
                      : 'text-md-on-dark-muted hover:text-md-on-dark'
                  }`}
                >
                  <ThemeIcon mode={opt.value} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <a
          href="tel:+917363099741"
          className="mt-auto inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-md-primary-on-dark text-md-on-primary-dark hover:bg-md-primary-on-dark-hover text-sm font-semibold transition-colors tabular-nums"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call 73630 99741
        </a>
      </aside>
    </>
  );
}
