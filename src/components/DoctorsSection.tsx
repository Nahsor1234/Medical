import { useMemo, useState } from 'react';
import {
  CalendarClock,
  CalendarPlus,
  RotateCcw,
  Search,
  SearchX,
  Stethoscope,
} from 'lucide-react';
import { DAY_FILTERS, DOCTORS, type Doctor } from '../data/storeData';

interface DoctorsSectionProps {
  onRequestDoctorSlot: (doctor: Doctor) => void;
}

export function DoctorsSection({ onRequestDoctorSlot }: DoctorsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState<'all' | 'gayatri' | 'verma' | 'radhika'>('all');
  const [dayFilter, setDayFilter] = useState<string>('all');

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DOCTORS.filter((doc) => {
      if (branchFilter !== 'all' && doc.branch !== branchFilter) return false;
      if (dayFilter !== 'all' && !doc.days.includes(dayFilter)) return false;
      if (q) {
        const hay = `${doc.name} ${doc.specialty} ${doc.qual} ${doc.reg} ${doc.branchLabel} ${doc.schedule}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, branchFilter, dayFilter]);

  const hasFilters = Boolean(searchQuery.trim() || branchFilter !== 'all' || dayFilter !== 'all');

  function handleReset() {
    setSearchQuery('');
    setBranchFilter('all');
    setDayFilter('all');
  }

  return (
    <section
      id="doctors"
      className="py-14 sm:py-16 lg:py-20 bg-md-bg border-y border-md-outline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
            <Stethoscope className="w-4 h-4 shrink-0" aria-hidden="true" />
            Visiting Specialists &amp; OPD
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-surface mb-2.5">
            Find a visiting doctor by branch, specialty, or day
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-surface-muted">
            All 14 doctors listed across M/s Gayatri Medical Store, Verma Diagnostic Centre, and M/s
            Radhika Homeo Pharmacy. Tap any doctor to request an appointment slot.
          </p>
        </div>

        {/* Search & Day Filter Card */}
        <div className="p-5 sm:p-6 rounded-3xl bg-md-surface-high border-[1.5px] border-md-outline shadow-m3-sm mb-3 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="doctorSearch"
              className="text-xs font-semibold uppercase tracking-wider text-md-on-surface-muted"
            >
              Search doctor or specialty
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-md-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                id="doctorSearch"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. Gynaecologist, Child, Orthopaedic, Ultrasound, Dental..."
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-md-surface border border-md-outline text-sm text-md-on-surface placeholder:text-md-on-surface-muted/75 focus:border-md-primary focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 pt-3 border-t border-md-outline/70"
            role="group"
            aria-label="Filter by visiting day"
          >
            <span className="text-xs font-semibold text-md-on-surface-muted mr-1">
              Visiting day:
            </span>
            {DAY_FILTERS.map((df) => {
              const active = dayFilter === df.value;
              return (
                <button
                  key={df.value}
                  type="button"
                  onClick={() => setDayFilter(df.value)}
                  aria-pressed={active}
                  className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-md-primary text-md-on-primary border-md-primary'
                      : 'bg-md-surface text-md-on-surface border-md-outline hover:bg-md-surface-dim'
                  }`}
                >
                  {df.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Branch Filter Pill Card */}
        <div
          className="p-4 sm:p-5 rounded-3xl bg-md-surface-high border-[1.5px] border-md-outline shadow-m3-sm mb-6 flex flex-col gap-3"
          role="group"
          aria-label="Filter doctors by branch"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-md-on-surface-muted">
            Filter by branch
          </span>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
            {(
              [
                { value: 'all', label: 'All Locations', tag: '14' },
                { value: 'gayatri', label: 'Gayatri Medical Store', tag: 'Main Shop' },
                { value: 'verma', label: 'Verma Diagnostic Centre', tag: 'Branch' },
                { value: 'radhika', label: 'Radhika Homeo Pharmacy', tag: 'Branch' },
              ] as const
            ).map((opt) => {
              const active = branchFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setBranchFilter(opt.value)}
                  aria-pressed={active}
                  className={`min-h-[48px] px-5 py-2 rounded-full text-sm sm:text-[0.92rem] font-bold inline-flex items-center justify-between sm:justify-start gap-3 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-md-primary text-md-on-primary border-md-primary shadow-m3-sm'
                      : 'bg-md-surface text-md-on-surface border-md-outline hover:bg-md-surface-dim/50 hover:border-md-primary/50'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full tabular-nums ${
                      active
                        ? 'bg-md-on-primary/18 text-md-on-primary'
                        : 'bg-md-surface-dim text-md-on-surface'
                    }`}
                  >
                    {opt.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span
            aria-live="polite"
            className="text-sm font-medium text-md-on-surface-muted tabular-nums"
          >
            Showing {filteredDoctors.length} of {DOCTORS.length} visiting doctor
            {filteredDoctors.length === 1 ? '' : 's'}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-md-outline bg-md-surface-high text-xs font-semibold text-md-on-surface hover:bg-md-surface-dim transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear Filters
            </button>
          )}
        </div>

        {/* Compact Doctor Directory */}
        {filteredDoctors.length === 0 ? (
          <div className="rounded-2xl bg-md-surface-high border-[1.5px] border-dashed border-md-outline py-10 px-6 text-center flex flex-col items-center gap-2.5">
            <SearchX className="w-8 h-8 text-md-on-surface-muted opacity-80" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-md-on-surface">
              No matching doctors found
            </h3>
            <p className="text-sm text-md-on-surface-muted max-w-[40ch]">
              Try clearing your search term or selecting a different visiting day or branch.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-1 inline-flex items-center gap-2 h-9 px-4 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="rounded-xl bg-md-surface-high border-[1.5px] border-md-outline px-3.5 py-3 flex items-center justify-between gap-3 hover:border-md-primary/60 transition-colors"
              >
                <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="font-display text-[0.94rem] font-bold text-md-on-surface leading-snug">
                      {doc.name}
                    </h3>
                    <span className="text-xs font-semibold text-md-primary leading-snug">
                      {doc.specialty}
                    </span>
                  </div>

                  <p className="text-[0.76rem] leading-snug text-md-on-surface-muted">
                    {doc.qual}
                    {doc.reg ? (
                      <span className="font-medium text-md-on-surface/80 tabular-nums">
                        {' '}
                        • {doc.reg}
                      </span>
                    ) : null}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 pt-0.5 text-[0.75rem]">
                    <span
                      className={`inline-flex items-center gap-1 font-semibold tabular-nums ${
                        doc.branch === 'verma'
                          ? 'text-md-secondary'
                          : doc.branch === 'gayatri'
                            ? 'text-md-primary'
                            : 'text-md-on-surface'
                      }`}
                    >
                      <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {doc.schedule}
                    </span>
                    <span className="text-md-on-surface-muted">• {doc.branchLabel}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestDoctorSlot(doc)}
                  aria-label={`Request slot with ${doc.name}`}
                  className="shrink-0 h-9 px-3 rounded-full bg-md-primary-container text-md-on-primary-container hover:bg-md-primary hover:text-md-on-primary text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <CalendarPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Slot</span>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
