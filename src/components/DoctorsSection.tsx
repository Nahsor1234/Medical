import { useMemo, useState } from 'react';
import { CalendarClock, CalendarPlus, Phone, Stethoscope } from 'lucide-react';
import {
  BRANCHES,
  BRANCH_ORDER,
  DOCTORS,
  MAIN_PHONE,
  formatPhoneDisplay,
  getDoctorCount,
  getTodayName,
  isAvailableToday,
  type BranchId,
  type Doctor,
} from '../data/storeData';

interface DoctorsSectionProps {
  onRequestDoctorSlot: (doctor: Doctor) => void;
}

type BranchFilter = 'all' | BranchId;

export function DoctorsSection({ onRequestDoctorSlot }: DoctorsSectionProps) {
  const [branchFilter, setBranchFilter] = useState<BranchFilter>('all');
  const today = getTodayName();

  const visibleDoctors = useMemo(() => {
    const list = DOCTORS.filter((doc) => branchFilter === 'all' || doc.branch === branchFilter);
    // Doctors visiting today come first; Array.sort is stable so the rest keep their order.
    return [...list].sort(
      (a, b) => Number(isAvailableToday(b, today)) - Number(isAvailableToday(a, today))
    );
  }, [branchFilter, today]);

  const chips: { value: BranchFilter; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: getDoctorCount() },
    ...BRANCH_ORDER.map((id) => ({
      value: id as BranchFilter,
      label: BRANCHES[id].shortName,
      count: getDoctorCount(id),
    })),
  ];

  return (
    <section
      id="doctors"
      className="scroll-mt-16 py-14 sm:py-16 lg:py-20 bg-md-bg border-y border-md-outline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
            <Stethoscope className="w-4 h-4 shrink-0" aria-hidden="true" />
            Visiting Specialists &amp; OPD
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-surface mb-2.5">
            Visiting doctors across all locations
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-surface-muted">
            {DOCTORS.length} visiting doctors. Those available today are listed first. Schedules can
            change, so please call to confirm before travelling.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 mb-6"
          role="group"
          aria-label="Filter doctors by location"
        >
          {chips.map((chip) => {
            const active = branchFilter === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                onClick={() => setBranchFilter(chip.value)}
                aria-pressed={active}
                className={`min-h-[44px] px-4 rounded-full text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                  active
                    ? 'bg-md-primary text-md-on-primary border-md-primary'
                    : 'bg-md-surface-high text-md-on-surface border-md-outline hover:bg-md-surface-dim'
                }`}
              >
                {chip.label} ({chip.count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleDoctors.map((doc) => {
            const availableToday = isAvailableToday(doc, today);
            const appointmentOnly = doc.days.includes('Appointment');
            const callNumber = doc.callNumber ?? MAIN_PHONE;
            return (
              <article
                key={doc.id}
                className="rounded-xl bg-md-surface-high border border-md-outline px-4 py-3.5 flex items-center justify-between gap-3 hover:border-md-primary/60 transition-colors"
              >
                <div className="min-w-0 flex-1 flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="font-display text-base font-bold text-md-on-surface leading-snug">
                      {doc.name}
                    </h3>
                    <span className="text-sm font-semibold text-md-primary leading-snug">
                      {doc.specialty}
                    </span>
                  </div>

                  <p className="text-xs leading-snug text-md-on-surface-muted">
                    {doc.qual}
                    {doc.reg ? (
                      <span className="font-medium text-md-on-surface/80 tabular-nums">
                        {' '}
                        • {doc.reg}
                      </span>
                    ) : null}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-sm">
                    {appointmentOnly ? (
                      <a
                        href={`tel:+91${callNumber}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-md-primary hover:underline tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {doc.schedule}: {formatPhoneDisplay(callNumber)}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-md-on-surface tabular-nums">
                        <CalendarClock
                          className="w-3.5 h-3.5 shrink-0 text-md-primary"
                          aria-hidden="true"
                        />
                        {doc.schedule}
                      </span>
                    )}
                    {availableToday && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-md-success-bg text-md-success">
                        Available today
                      </span>
                    )}
                    <span className="text-xs text-md-on-surface-muted">{doc.branchLabel}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestDoctorSlot(doc)}
                  aria-label={`Enquire about an appointment with ${doc.name}`}
                  className="shrink-0 h-10 px-3.5 rounded-full bg-md-primary-container text-md-on-primary-container hover:bg-md-primary hover:text-md-on-primary text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <CalendarPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Enquire</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
