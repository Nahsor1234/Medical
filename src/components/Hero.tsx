import { CalendarCheck, Clock, MessageCircle, Phone } from 'lucide-react';
import {
  BRANCHES,
  DOCTORS,
  MAIN_PHONE,
  WHATSAPP_URL,
  formatPhoneDisplay,
  getTodayName,
  isAvailableToday,
} from '../data/storeData';
import { SafeImage } from './SafeImage';

const CALL_LABEL = formatPhoneDisplay(MAIN_PHONE).replace('+91 ', '');

export function Hero() {
  const today = getTodayName();
  const todaysDoctors = DOCTORS.filter((doc) => isAvailableToday(doc, today));
  const shop = BRANCHES.gayatri;

  return (
    <section
      id="top"
      className="band-dark bg-md-surface-dark text-md-on-dark border-b border-md-outline-dark py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-md-success-on-dark mb-7">
          <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
          Open 24 Hours • Mon–Sun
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
              24×7 Chemist &amp; Druggist opposite Uttar Latabari Rural Hospital, with two branches:{' '}
              <strong className="text-md-on-dark font-semibold">Verma Diagnostic Centre</strong> and{' '}
              <strong className="text-md-on-dark font-semibold">M/s Radhika Homeo Pharmacy</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-md-primary-on-dark text-md-on-primary-dark hover:bg-md-primary-on-dark-hover text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Book Doctor or Lab Test
              </a>
              <a
                href={`tel:+91${MAIN_PHONE}`}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-md-surface-dark-2 border border-md-outline-dark text-md-on-dark hover:bg-md-surface-dark-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call {CALL_LABEL}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-md-outline-dark text-md-on-dark hover:bg-md-surface-dark-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            <div className="pt-5 border-t border-md-outline-dark">
              <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-md-on-dark-muted mb-2.5">
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                Visiting doctors today ({today})
              </h2>
              {todaysDoctors.length > 0 ? (
                <ul className="flex flex-col gap-1.5 text-sm">
                  {todaysDoctors.map((doc) => (
                    <li key={doc.id} className="text-md-on-dark-muted">
                      <span className="font-semibold text-md-on-dark">{doc.name}</span> —{' '}
                      {doc.specialty} • {doc.schedule}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-md-on-dark-muted">
                  No fixed-day doctors today.{' '}
                  <a
                    href="#doctors"
                    className="font-semibold text-md-on-dark underline underline-offset-2"
                  >
                    See the full schedule
                  </a>{' '}
                  or call to confirm.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] overflow-hidden border border-md-outline-dark bg-md-surface-dark-2 shadow-m3-lg">
              <div className="relative block w-full aspect-[4/3] overflow-hidden bg-md-surface-dark-3">
                <SafeImage
                  src={shop.photo}
                  alt="Storefront of M/s Gayatri Medical Store, Chemist and Druggist in Kalchini, Alipurduar"
                  loading="eager"
                  fetchPriority="high"
                  width={shop.photoSize.width}
                  height={shop.photoSize.height}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3 bg-md-surface-dark-2">
                <div className="min-w-0">
                  <strong className="block text-sm font-semibold text-md-on-dark truncate">
                    {shop.name} (Main Shop)
                  </strong>
                  <span className="block text-xs text-md-on-dark-muted truncate">
                    P.O. Kalchini, Alipurduar • Paytm &amp; UPI
                  </span>
                </div>
                <a
                  href="#branches"
                  className="inline-flex items-center justify-center h-9 px-3.5 rounded-full bg-md-surface-dark-3 border border-md-outline-dark text-xs font-semibold text-md-on-dark hover:bg-md-primary-on-dark hover:text-md-on-primary-dark hover:border-transparent transition-colors whitespace-nowrap shrink-0"
                >
                  View locations
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
