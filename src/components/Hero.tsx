import { CalendarPlus, Clock, Copy, Phone, Star } from 'lucide-react';
import { PHOTOS } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onCopy: (text: string, label: string) => void;
}

export function Hero({ onCopy }: HeroProps) {
  return (
    <section
      id="top"
      className="bg-md-surface text-md-on-surface border-b border-md-outline py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Top status row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-md-on-surface-muted mb-7">
          <span className="inline-flex items-center gap-1.5 text-md-success">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            Open 24 Hours • Mon–Sun
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Star className="w-4 h-4 text-md-secondary shrink-0" aria-hidden="true" />
            4.3★ Google • 4.1★ Justdial
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-md-primary mb-2.5">
                Kalchini • Alipurduar • West Bengal
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.025em] leading-[1.06] text-[clamp(2.35rem,4.5vw,3.7rem)] text-[#3E7822]">
                M/s Gayatri Medical Store
              </h1>
            </div>

            <p className="text-base sm:text-[1.0625rem] leading-relaxed text-md-on-surface-muted max-w-[60ch]">
              24×7 Chemist &amp; Druggist opposite Uttar Latabari Rural Hospital, Kalchini—supported
              by our two dedicated branches,{' '}
              <strong className="text-md-on-surface font-semibold">Verma Diagnostic Centre</strong>{' '}
              and{' '}
              <strong className="text-md-on-surface font-semibold">
                M/s Radhika Homeo Pharmacy
              </strong>
              , for complete medicines, specialist consultations, imaging, and pathology under one
              local network.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-m3-sm"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                Book Doctor or Lab Test
              </a>
              <a
                href="tel:+917363099741"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-md-primary-container text-md-on-primary-container hover:opacity-90 text-sm font-semibold transition-opacity whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call 73630 99741
              </a>
              <button
                type="button"
                onClick={() => onCopy('7363099741', 'Phone number 73630 99741 copied')}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full border border-md-outline bg-md-surface-high text-md-on-surface hover:bg-md-surface-dim text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                Copy Number
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-md-outline">
              <div>
                <span className="block text-xs font-medium text-md-on-surface-muted mb-0.5">
                  Main Pharmacy
                </span>
                <span className="block font-display text-sm sm:text-[0.95rem] font-semibold text-md-on-surface">
                  Opp. Uttar Latabari R.H.
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-md-on-surface-muted mb-0.5">
                  Visiting Doctors
                </span>
                <span className="block font-display text-sm sm:text-[0.95rem] font-semibold text-md-on-surface tabular-nums">
                  14 Specialists on Panel
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-md-on-surface-muted mb-0.5">
                  Lab &amp; Home Collection
                </span>
                <span className="block font-display text-sm sm:text-[0.95rem] font-semibold text-md-on-surface tabular-nums">
                  97350 35830
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] overflow-hidden border-[1.5px] border-md-outline bg-md-surface-high shadow-m3-md">
              <div className="relative block w-full aspect-[4/3] overflow-hidden bg-md-surface-dim">
                <SafeImage
                  src={PHOTOS.gayatri}
                  alt="Storefront of M/s Gayatri Medical Store, Chemist and Druggist in Kalchini, Alipurduar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3 bg-md-surface-high border-t border-md-outline">
                <div className="min-w-0">
                  <strong className="block text-sm font-semibold text-md-on-surface truncate">
                    M/s Gayatri Medical Store (Main Shop)
                  </strong>
                  <span className="block text-xs text-md-on-surface-muted truncate">
                    P.O. Kalchini, Alipurduar • Paytm &amp; UPI
                  </span>
                </div>
                <a
                  href="#branches"
                  className="inline-flex items-center justify-center h-9 px-3.5 rounded-full bg-md-primary-container text-md-on-primary-container hover:bg-md-primary hover:text-md-on-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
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
