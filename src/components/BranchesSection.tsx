import { Building2, CalendarPlus, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import {
  BRANCHES,
  BRANCH_ORDER,
  getDoctorCount,
  formatPhoneDisplay,
  type BranchId,
} from '../data/storeData';
import { SafeImage } from './SafeImage';

interface BranchesSectionProps {
  onEnquireBranch: (branchId: BranchId) => void;
}

export function BranchesSection({ onEnquireBranch }: BranchesSectionProps) {
  return (
    <section id="branches" className="scroll-mt-16 py-14 sm:py-16 lg:py-20 bg-md-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
            <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            Main Shop &amp; Two Branches
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-surface mb-2.5">
            One healthcare network in Kalchini
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-surface-muted">
            Our main 24×7 pharmacy and its two branches, with addresses, services and direct
            contact numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {BRANCH_ORDER.map((id) => {
            const b = BRANCHES[id];
            const doctors = getDoctorCount(id);
            return (
              <article
                key={id}
                id={`branch-${id}`}
                className="scroll-mt-20 rounded-[28px] bg-md-surface-high border border-md-outline shadow-m3-sm overflow-hidden flex flex-col"
              >
                <div
                  className={`relative w-full aspect-[4/3] overflow-hidden ${
                    b.photoFit === 'contain' ? 'bg-md-surface-dim' : 'bg-md-surface-dark-2'
                  }`}
                >
                  <SafeImage
                    src={b.photo}
                    alt={b.photoAlt}
                    width={b.photoSize.width}
                    height={b.photoSize.height}
                    className={`w-full h-full ${
                      b.photoFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  <span
                    className={`absolute top-3 left-3 text-[0.7rem] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border ${
                      b.isMain
                        ? 'bg-md-primary text-md-on-primary border-transparent'
                        : 'bg-md-surface-high text-md-on-surface border-md-outline'
                    }`}
                  >
                    {b.tagLabel}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col gap-4">
                  <div>
                    <span
                      className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${
                        b.isMain ? 'text-md-primary' : 'text-md-secondary'
                      }`}
                    >
                      {b.role}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-md-on-surface">
                      {b.name}
                    </h3>
                    <p className="text-sm text-md-on-surface-muted mt-0.5">
                      {doctors} visiting doctor{doctors === 1 ? '' : 's'}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-md-on-surface-muted">{b.desc}</p>

                  <div className="flex flex-col gap-2.5 text-sm text-md-on-surface">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="w-4 h-4 text-md-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b.address}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock
                        className="w-4 h-4 text-md-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b.hours}</span>
                    </div>
                    <div className="flex items-start gap-2.5 tabular-nums">
                      <Phone
                        className="w-4 h-4 text-md-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b.phones.map(formatPhoneDisplay).join(' / ')}</span>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-1.5 text-sm text-md-on-surface pt-3 border-t border-md-outline/70">
                    {b.services.map((service) => (
                      <li key={service} className="flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-md-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onEnquireBranch(id)}
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Enquire here
                    </button>
                    <a
                      href={`tel:+91${b.phones[0]}`}
                      className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-md-primary-container text-md-on-primary-container hover:opacity-90 text-sm font-semibold transition-opacity whitespace-nowrap tabular-nums"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Call
                    </a>
                    {b.mapQuery && (
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${b.mapQuery}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full border border-md-outline bg-md-surface text-md-on-surface hover:bg-md-surface-dim text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Directions
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
