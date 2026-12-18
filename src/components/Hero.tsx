import { CalendarPlus, Clock, Contrast, Copy, Moon, Phone, Star, Sun, ZoomIn } from 'lucide-react';
import { PHOTOS, type ThemeMode } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onCopy: (text: string, label: string) => void;
  onOpenLightbox: (src: string, title: string, trigger?: HTMLElement | null) => void;
}

const THEME_OPTIONS: { value: ThemeMode; label: string; title: string }[] = [
  { value: 'balanced', label: 'Balanced', title: 'Balanced tonal theme (hybrid)' },
  { value: 'dusk', label: 'Dusk', title: 'Dusk dark tonal theme' },
  { value: 'daylight', label: 'Daylight', title: 'Daylight tonal theme' },
];

export function Hero({ theme, onThemeChange, onCopy, onOpenLightbox }: HeroProps) {
  return (
    <section
      id="top"
      className="band-dark bg-md-surface-dark text-md-on-dark border-b border-md-outline-dark py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Top utility row: quiet hours/rating + tonal theme selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-md-on-dark-muted">
            <span className="inline-flex items-center gap-1.5 text-md-success-on-dark">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              Open 24 Hours • Mon–Sun
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Star className="w-4 h-4 text-md-secondary-on-dark shrink-0" aria-hidden="true" />
              4.3★ Google • 4.1★ Justdial
            </span>
          </div>

          <div
            className="hidden md:inline-flex items-center p-1 rounded-full bg-md-surface-dark-2 border border-md-outline-dark gap-0.5 shrink-0"
            role="group"
            aria-label="Surface tone"
          >
            {THEME_OPTIONS.map((opt) => {
              const active = theme === opt.value;
              const Icon = opt.value === 'dusk' ? Moon : opt.value === 'daylight' ? Sun : Contrast;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onThemeChange(opt.value)}
                  aria-pressed={active}
                  title={opt.title}
                  className={`h-8 px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-md-primary-on-dark text-md-on-primary-dark'
                      : 'text-md-on-dark-muted hover:text-md-on-dark'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-md-primary-on-dark mb-2.5">
                Kalchini • Alipurduar • West Bengal
              </p>
              <h1 className="font-display font-extrabold tracking-tight leading-[1.08] text-[clamp(2.25rem,4.2vw,3.5rem)] text-md-on-dark">
                M/s Gayatri Medical Store
              </h1>
            </div>

            <p className="text-base sm:text-[1.0625rem] leading-relaxed text-md-on-dark-muted max-w-[60ch]">
              24×7 Chemist &amp; Druggist opposite Uttar Latabari Rural Hospital, Kalchini—supported
              by our two dedicated branches,{' '}
              <strong className="text-md-on-dark font-semibold">Verma Diagnostic Centre</strong> and{' '}
              <strong className="text-md-on-dark font-semibold">M/s Radhika Homeo Pharmacy</strong>,
              for complete medicines, specialist consultations, imaging, and pathology under one local
              network.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-md-primary-on-dark text-md-on-primary-dark hover:bg-md-primary-on-dark-hover text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                Book Doctor or Lab Test
              </a>
              <a
                href="tel:+917363099741"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-md-surface-dark-2 border border-md-outline-dark text-md-on-dark hover:bg-md-surface-dark-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call 73630 99741
              </a>
              <button
                type="button"
                onClick={() => onCopy('7363099741', 'Phone number 73630 99741 copied')}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full border border-md-outline-dark text-md-on-dark-muted hover:text-md-on-dark hover:bg-md-surface-dark-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                Copy Number
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-md-outline-dark">
              <div>
                <span className="block text-xs font-medium text-md-on-dark-muted mb-0.5">
                  Main Pharmacy
                </span>
                <span className="block font-display text-sm sm:text-[0.95rem] font-semibold text-md-on-dark">
                  Opp. Uttar Latabari R.H.
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-md-on-dark-muted mb-0.5">
                  Visiting Doctors
                </span>
                <span className="block font-display text-sm sm:text-[0.95rem] font-semibold text-md-on-dark tabular-nums">
                  14 Specialists on Panel
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-md-on-dark-muted mb-0.5">
                  Lab &amp; Home Collection
                </span>
                <span className="block font-display text-sm sm:text-[0.95rem] font-semibold text-md-on-dark tabular-nums">
                  97350 35830
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] overflow-hidden border border-md-outline-dark bg-md-surface-dark-2 shadow-m3-lg">
              <button
                type="button"
                onClick={(e) =>
                  onOpenLightbox(
                    PHOTOS.gayatri,
                    'M/s Gayatri Medical Store (Main Shop) — P.O. Kalchini, Dist. Alipurduar',
                    e.currentTarget
                  )
                }
                aria-label="Inspect full storefront photo of M/s Gayatri Medical Store"
                className="relative block w-full aspect-[4/3] overflow-hidden group cursor-pointer bg-md-surface-dark-3"
              >
                <SafeImage
                  src={PHOTOS.gayatri}
                  alt="Storefront of M/s Gayatri Medical Store, Chemist and Druggist in Kalchini, Alipurduar"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-md-surface-dark/80 text-md-on-dark border border-md-outline-dark/80 opacity-90 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <div className="p-4 flex items-center justify-between gap-3 bg-md-surface-dark-2">
                <div className="min-w-0">
                  <strong className="block text-sm font-semibold text-md-on-dark truncate">
                    M/s Gayatri Medical Store (Main Shop)
                  </strong>
                  <span className="block text-xs text-md-on-dark-muted truncate">
                    P.O. Kalchini, Alipurduar • Paytm &amp; UPI
                  </span>
                </div>
                <a
                  href="#branches"
                  className="inline-flex items-center justify-center h-9 px-3.5 rounded-full bg-md-surface-dark-3 border border-md-outline-dark text-xs font-semibold text-md-on-dark hover:bg-md-primary-on-dark hover:text-md-on-primary-dark hover:border-transparent transition-colors whitespace-nowrap shrink-0"
                >
                  3 Locations
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
