import type { BranchId } from '../data/storeData';

interface FooterProps {
  onJumpBranch: (branchId: BranchId) => void;
}

export function Footer({ onJumpBranch }: FooterProps) {
  return (
    <footer className="band-dark bg-md-surface-dark text-md-on-dark border-t border-md-outline-dark pt-12 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-md-outline-dark">
          <div className="md:col-span-5">
            <h3 className="font-display text-base font-bold text-md-on-dark mb-2.5">
              M/s Gayatri Medical Store
            </h3>
            <p className="text-sm leading-relaxed text-md-on-dark-muted max-w-[42ch]">
              Main 24×7 Chemist &amp; Druggist opposite Uttar Latabari Rural Hospital, Kalchini,
              Alipurduar, West Bengal. Serving patients alongside our branches Verma Diagnostic
              Centre and M/s Radhika Homeo Pharmacy.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-md-primary-on-dark mb-3">
              Our Locations
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-md-on-dark-muted">
              <li>
                <a
                  href="#branches"
                  onClick={() => onJumpBranch('gayatri')}
                  className="hover:text-md-on-dark transition-colors"
                >
                  M/s Gayatri Medical Store (Main Shop)
                </a>
              </li>
              <li>
                <a
                  href="#branches"
                  onClick={() => onJumpBranch('verma')}
                  className="hover:text-md-on-dark transition-colors"
                >
                  Verma Diagnostic Centre (Branch)
                </a>
              </li>
              <li>
                <a
                  href="#branches"
                  onClick={() => onJumpBranch('radhika')}
                  className="hover:text-md-on-dark transition-colors"
                >
                  M/s Radhika Homeo Pharmacy (Branch)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-md-primary-on-dark mb-3">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-md-on-dark-muted">
              <li>
                <a href="#doctors" className="hover:text-md-on-dark transition-colors">
                  Visiting Doctors Schedule
                </a>
              </li>
              <li>
                <a href="#diagnostics" className="hover:text-md-on-dark transition-colors">
                  Ultrasound, X-Ray &amp; Pathology
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-md-on-dark transition-colors">
                  Home Sample Collection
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
              href="tel:+917363099741"
              className="font-semibold text-md-on-dark hover:text-md-primary-on-dark tabular-nums"
            >
              73630 99741
            </a>{' '}
            to confirm doctor timings before travelling.
          </span>
        </div>
      </div>
    </footer>
  );
}
