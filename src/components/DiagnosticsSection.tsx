import { Check, Home, Microscope, Phone, X, ZoomIn } from 'lucide-react';
import { IMAGING_TESTS, LAB_DEPTS, PHOTOS } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface DiagnosticsSectionProps {
  selectedTests: string[];
  onToggleTest: (testLabel: string) => void;
  onBookSelected: () => void;
  onOpenLightbox: (src: string, title: string, trigger?: HTMLElement | null) => void;
}

export function DiagnosticsSection({
  selectedTests,
  onToggleTest,
  onBookSelected,
  onOpenLightbox,
}: DiagnosticsSectionProps) {
  const selectedSet = new Set(selectedTests);

  return (
    <section
      id="diagnostics"
      className="band-dark py-14 sm:py-16 lg:py-20 bg-md-surface-dark text-md-on-dark border-b border-md-outline-dark"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary-on-dark mb-2">
            <Microscope className="w-4 h-4 shrink-0" aria-hidden="true" />
            Verma Diagnostic Centre — Branch
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-dark mb-2.5">
            Imaging, cardiac diagnostics &amp; clinical pathology
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-dark-muted">
            Near Uttar Latabari R.H., Kalchini. Select any tests below to prepare a quick booking or
            request Home Sample Collection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: interactive tests and lab departments */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-md-primary-on-dark mb-3.5">
                Imaging, Cardiac &amp; Pathology Modalities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {IMAGING_TESTS.map((test) => {
                  const active = selectedSet.has(test.name);
                  return (
                    <button
                      key={test.id}
                      type="button"
                      onClick={() => onToggleTest(test.name)}
                      aria-pressed={active}
                      className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                        active
                          ? 'bg-md-surface-dark-3 border-md-primary-on-dark text-md-on-dark'
                          : 'bg-md-surface-dark-2 border-md-outline-dark text-md-on-dark hover:border-md-primary-on-dark/60'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg border shrink-0 mt-0.5 grid place-items-center transition-colors ${
                          active
                            ? 'bg-md-primary-on-dark border-md-primary-on-dark text-md-on-primary-dark'
                            : 'border-md-outline-dark bg-md-surface-dark'
                        }`}
                        aria-hidden="true"
                      >
                        {active && <Check className="w-4 h-4 stroke-[2.75]" />}
                      </span>
                      <span className="flex flex-col gap-1">
                        <strong className="font-display text-[0.95rem] font-bold leading-snug text-md-on-dark">
                          {test.name}
                        </strong>
                        <span className="text-xs leading-relaxed text-md-on-dark-muted">
                          {test.sub}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-md-primary-on-dark mb-3">
                Clinical Laboratory Departments
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {LAB_DEPTS.map((dept) => {
                  const key = `Lab: ${dept}`;
                  const active = selectedSet.has(key);
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => onToggleTest(key)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-4 rounded-full text-sm font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-md-primary-on-dark text-md-on-primary-dark border-md-primary-on-dark font-semibold'
                          : 'bg-md-surface-dark-2 text-md-on-dark border-md-outline-dark hover:border-md-primary-on-dark/60'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />}
                      <span>{dept}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-md-on-dark-muted border-t border-md-outline-dark pt-4">
              Blood, urine, and stool testing available daily (
              <span lang="hi" className="text-md-on-dark">
                खुन, पेसाब, पैखाना का जांच
              </span>
              ) with quality-assured reporting, affordable rates, and experienced technicians.
            </p>
          </div>

          {/* Right column: sticky checklist summary card */}
          <aside
            aria-label="Selected diagnostic tests"
            className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-md-surface-dark-2 border border-md-outline-dark p-5 flex flex-col gap-4 shadow-m3-lg"
          >
            <button
              type="button"
              onClick={(e) =>
                onOpenLightbox(
                  PHOTOS.lab,
                  'Verma Diagnostic Centre — Clinical Laboratory & Home Sample Collection',
                  e.currentTarget
                )
              }
              aria-label="Zoom laboratory services poster"
              className="relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-md-outline-dark bg-md-surface-dark-3 group cursor-pointer"
            >
              <SafeImage
                src={PHOTOS.lab}
                alt="Laboratory services poster listing Haematology, Biochemistry, Microbiology, Serology, Urine Analysis and Home Sample Collection numbers 7363099741 and 9735035830"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-md-surface-dark/85 border border-md-outline-dark text-md-on-dark grid place-items-center">
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            <div>
              <strong className="block font-display text-base font-bold text-md-on-dark mb-1">
                Your Test Checklist (<span className="tabular-nums">{selectedTests.length}</span>)
              </strong>
              <p className="text-xs leading-relaxed text-md-on-dark-muted">
                {selectedTests.length === 0
                  ? 'Tap any imaging or lab test on the left to build a booking list, or call directly for home sample collection.'
                  : `${selectedTests.length} test${selectedTests.length === 1 ? '' : 's'} selected. Click below to prefill your home collection or lab slot request.`}
              </p>
            </div>

            {selectedTests.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {selectedTests.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onToggleTest(item)}
                    aria-label={`Remove ${item} from checklist`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-md-surface-dark-3 border border-md-outline-dark text-xs font-medium text-md-on-dark hover:border-md-secondary-on-dark transition-colors cursor-pointer"
                  >
                    <span>{item}</span>
                    <X className="w-3 h-3 opacity-80" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onBookSelected}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-md-primary-on-dark text-md-on-primary-dark hover:bg-md-primary-on-dark-hover text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book Home Sample Collection / Lab Slot</span>
            </button>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-md-outline-dark">
              <a
                href="tel:+917363099741"
                className="flex-1 min-w-[130px] h-10 px-3 rounded-full bg-md-surface-dark-3 border border-md-outline-dark text-md-on-dark hover:bg-md-surface-dark text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                73630 99741
              </a>
              <a
                href="tel:+919735035830"
                className="flex-1 min-w-[130px] h-10 px-3 rounded-full bg-md-surface-dark-3 border border-md-outline-dark text-md-on-dark hover:bg-md-surface-dark text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                97350 35830
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
