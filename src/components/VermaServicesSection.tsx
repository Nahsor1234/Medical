import {
  Activity,
  Bone,
  CalendarPlus,
  FlaskConical,
  HeartPulse,
  Microscope,
  Smile,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { IMAGING_TESTS, LAB_DEPTS } from '../data/storeData';

interface VermaServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  usg: Waves,
  xray: Bone,
  'dental-xray': Smile,
  ecg: Activity,
  echo: HeartPulse,
  pathology: FlaskConical,
};

export function VermaServicesSection({ onBookService }: VermaServicesSectionProps) {
  return (
    <section
      id="verma-services"
      className="scroll-mt-16 py-12 sm:py-14 lg:py-16 bg-md-surface border-t border-md-outline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
              <Microscope className="w-4 h-4 shrink-0" aria-hidden="true" />
              Verma Diagnostic Centre • Branch
            </span>
            <h2 className="font-display font-bold tracking-tight text-[clamp(1.55rem,2.8vw,2.15rem)] leading-tight text-md-on-surface mb-1.5">
              Imaging, cardiac tests &amp; pathology
            </h2>
            <p className="text-[0.95rem] leading-relaxed text-md-on-surface-muted">
              Diagnostic services at Verma Diagnostic Centre. Specialist scan days are listed in the
              doctors schedule below.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookService('Diagnostic Test / Home Sample Collection')}
            className="self-start sm:self-auto inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CalendarPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Book Lab / Scan Slot
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMAGING_TESTS.map((test) => {
            const Icon = SERVICE_ICONS[test.id] ?? Microscope;
            return (
              <article
                key={test.id}
                className="p-5 rounded-2xl bg-md-surface-high border border-md-outline flex items-start gap-4"
              >
                <span
                  className="w-12 h-12 rounded-2xl bg-md-primary-container text-md-on-primary-container grid place-items-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="w-6 h-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-md-on-surface leading-snug mb-1">
                    {test.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-md-on-surface-muted">{test.sub}</p>
                  {test.id === 'pathology' && (
                    <ul className="flex flex-wrap gap-1.5 mt-3" aria-label="Laboratory departments">
                      {LAB_DEPTS.map((dept) => (
                        <li
                          key={dept}
                          className="text-xs font-medium px-2.5 py-1 rounded-full bg-md-surface border border-md-outline text-md-on-surface"
                        >
                          {dept}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
