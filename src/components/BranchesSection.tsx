import type { KeyboardEvent } from 'react';
import {
  Building2,
  CalendarPlus,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ZoomIn,
} from 'lucide-react';
import {
  BRANCHES,
  BRANCH_ORDER,
  formatPhoneDisplay,
  type BranchId,
} from '../data/storeData';
import { SafeImage } from './SafeImage';

interface BranchesSectionProps {
  activeBranch: BranchId;
  onSelectBranch: (branchId: BranchId) => void;
  onEnquireBranch: (branchId: BranchId) => void;
  onOpenLightbox: (src: string, title: string, trigger?: HTMLElement | null) => void;
}

export function BranchesSection({
  activeBranch,
  onSelectBranch,
  onEnquireBranch,
  onOpenLightbox,
}: BranchesSectionProps) {
  const current = BRANCHES[activeBranch];

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = BRANCH_ORDER[(index + 1) % BRANCH_ORDER.length];
      onSelectBranch(next);
      document.getElementById(`tab-${next}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = BRANCH_ORDER[(index - 1 + BRANCH_ORDER.length) % BRANCH_ORDER.length];
      onSelectBranch(prev);
      document.getElementById(`tab-${prev}`)?.focus();
    }
  }

  return (
    <section id="branches" className="py-14 sm:py-16 lg:py-20 bg-md-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
            <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            Main Shop &amp; Two Branches
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-surface mb-2.5">
            One healthcare network near Uttar Latabari Rural Hospital
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-surface-muted">
            Switch between our main 24×7 pharmacy and its two specialized branches to check exact
            services, addresses, and direct contact numbers.
          </p>
        </div>

        {/* Interactive M3 Branch Tabs */}
        <div
          className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-md-surface-dim border border-md-outline mb-6"
          role="tablist"
          aria-label="Select store or branch"
        >
          {BRANCH_ORDER.map((id, idx) => {
            const b = BRANCHES[id];
            const selected = activeBranch === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={selected}
                aria-controls="branchSpotlight"
                tabIndex={selected ? 0 : -1}
                onClick={() => onSelectBranch(id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-md-primary text-md-on-primary shadow-m3-sm'
                    : 'text-md-on-surface hover:bg-md-surface-high'
                }`}
              >
                <span>{b.shortName}</span>
                <span
                  className={`text-[0.68rem] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                    selected
                      ? 'bg-md-on-primary/18 text-md-on-primary'
                      : 'bg-md-surface-high text-md-on-surface-muted border border-md-outline'
                  }`}
                >
                  {b.tagLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Branch Spotlight Panel */}
        <div
          id="branchSpotlight"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="rounded-[28px] bg-md-surface-high border border-md-outline shadow-m3-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 relative bg-md-surface-dark-2">
            <button
              type="button"
              onClick={(e) =>
                onOpenLightbox(
                  current.photo,
                  `${current.name} — ${current.role}`,
                  e.currentTarget
                )
              }
              aria-label={`View full photo of ${current.name}`}
              className="relative block w-full h-full min-h-[260px] lg:min-h-[380px] overflow-hidden group cursor-pointer"
            >
              <SafeImage
                src={current.photo}
                alt={current.photoAlt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-md-surface-dark/85 text-md-on-dark border border-md-outline-dark text-xs font-medium">
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                Inspect Photo
              </span>
            </button>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div>
                <span
                  className={`inline-block text-xs font-bold uppercase tracking-wider mb-1.5 ${
                    current.isMain ? 'text-md-primary' : 'text-md-secondary'
                  }`}
                >
                  {current.role}
                </span>
                <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-md-on-surface">
                  {current.name}
                </h3>
              </div>

              <p className="text-[0.96rem] leading-relaxed text-md-on-surface-muted">
                {current.desc}
              </p>

              <div className="flex flex-col gap-2.5 pt-1 text-sm text-md-on-surface">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-md-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{current.address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock
                    className="w-4 h-4 text-md-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{current.hours}</span>
                </div>
                <div className="flex items-start gap-2.5 tabular-nums">
                  <Phone
                    className="w-4 h-4 text-md-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{current.phones.map(formatPhoneDisplay).join(' / ')}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-md-outline/70">
                <span className="block text-xs font-semibold uppercase tracking-wider text-md-on-surface-muted mb-2">
                  Available Services
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-md-on-surface">
                  {current.services.map((service) => (
                    <li key={service} className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-md-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onEnquireBranch(current.id)}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                Enquire at this Location
              </button>
              <a
                href={`tel:+91${current.phones[0]}`}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-md-primary-container text-md-on-primary-container hover:opacity-90 text-sm font-semibold transition-opacity whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call {current.phones[0].slice(0, 5)} {current.phones[0].slice(5)}
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${current.mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full border border-md-outline bg-md-surface text-md-on-surface hover:bg-md-surface-dim text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>
        </div>

        {/* Quick 3-Branch Overview Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5"
          aria-label="Quick branch overview"
        >
          {BRANCH_ORDER.map((id) => {
            const b = BRANCHES[id];
            const selected = activeBranch === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectBranch(id)}
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                  selected
                    ? 'bg-md-primary-container border-md-primary text-md-on-primary-container shadow-m3-sm'
                    : 'bg-md-surface-high border-md-outline text-md-on-surface hover:bg-md-surface hover:border-md-primary/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[0.7rem] font-bold uppercase tracking-wider ${
                      selected
                        ? 'text-md-on-primary-container'
                        : b.isMain
                          ? 'text-md-primary'
                          : 'text-md-secondary'
                    }`}
                  >
                    {b.tagLabel}
                  </span>
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      selected ? 'text-md-on-primary-container/85' : 'text-md-on-surface-muted'
                    }`}
                  >
                    {b.doctorCountLabel}
                  </span>
                </div>
                <strong className="font-display text-base font-bold leading-snug">
                  {b.name}
                </strong>
                <span
                  className={`text-xs ${
                    selected ? 'text-md-on-primary-container/90' : 'text-md-on-surface-muted'
                  }`}
                >
                  {b.miniSubtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
