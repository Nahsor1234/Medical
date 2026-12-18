import { BRANCHES, BRANCH_ORDER, MAIN_PHONE, formatPhoneDisplay } from '../data/storeData';

const CALL_LABEL = formatPhoneDisplay(MAIN_PHONE).replace('+91 ', '');

export function Footer() {
  return (
    <footer className="band-dark bg-md-surface-dark text-md-on-dark border-t border-md-outline-dark pt-12 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-md-outline-dark">
          <div className="md:col-span-5">
            <h3 className="font-display text-base font-bold text-md-on-dark mb-2.5">
              M/s Gayatri Medical Store
            </h3>
            <p className="text-sm leading-relaxed text-md-on-dark-muted max-w-[42ch]">
              24×7 Chemist &amp; Druggist, Kalchini, Alipurduar, West Bengal.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-md-primary-on-dark mb-3">
              Our Locations
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-md-on-dark-muted">
              {BRANCH_ORDER.map((id) => (
                <li key={id}>
                  <a href={`#branch-${id}`} className="hover:text-md-on-dark transition-colors">
                    {BRANCHES[id].name}
                    {BRANCHES[id].isMain ? ' (Main Shop)' : ''}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-md-primary-on-dark mb-3">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-md-on-dark-muted">
              <li>
                <a href="#verma-services" className="hover:text-md-on-dark transition-colors">
                  Diagnostic Services
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-md-on-dark transition-colors">
                  Visiting Doctors Schedule
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-md-on-dark transition-colors">
                  Enquiries &amp; Home Sample Collection
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-md-on-dark-muted">
          <span>© M/s Gayatri Medical Store, Kalchini, Alipurduar (W.B.)</span>
          <span>
            Please call{' '}
            <a
              href={`tel:+91${MAIN_PHONE}`}
              className="font-semibold text-md-on-dark hover:text-md-primary-on-dark tabular-nums"
            >
              {CALL_LABEL}
            </a>{' '}
            to confirm doctor timings before travelling.
          </span>
        </div>
      </div>
    </footer>
  );
}
