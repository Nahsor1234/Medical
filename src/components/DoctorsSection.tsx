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
      className="py-14 sm:py-16 lg:py-20 bg-md-surface border-y border-md-outline"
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

        {/* Search & Filter Toolbar */}
        <div className="p-5 sm:p-6 rounded-3xl bg-md-surface-high border border-md-outline shadow-m3-sm mb-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 flex flex-col gap-1.5">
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

            <div className="md:col-span-5 flex flex-col gap-1.5">
              <label
                htmlFor="branchFilter"
                className="text-xs font-semibold uppercase tracking-wider text-md-on-surface-muted"
              >
                Filter by branch
              </label>
              <select
                id="branchFilter"
                value={branchFilter}
                onChange={(e) =>
                  setBranchFilter(e.target.value as 'all' | 'gayatri' | 'verma' | 'radhika')
                }
                className="w-full h-11 px-3.5 rounded-xl bg-md-surface border border-md-outline text-sm text-md-on-surface focus:border-md-primary focus:outline-none transition-colors"
              >
                <option value="all">All 3 Locations (14 doctors)</option>
                <option value="gayatri">M/s Gayatri Medical Store — Main (6)</option>
                <option value="verma">Verma Diagnostic Centre — Branch (7)</option>
                <option value="radhika">M/s Radhika Homeo Pharmacy — Branch (1)</option>
              </select>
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

        {/* Doctor Grid or Empty State */}
        {filteredDoctors.length === 0 ? (
          <div className="rounded-3xl bg-md-surface-high border border-dashed border-md-outline py-14 px-6 text-center flex flex-col items-center gap-3">
            <SearchX className="w-10 h-10 text-md-on-surface-muted opacity-80" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-md-on-surface">
              No matching doctors found
            </h3>
            <p className="text-sm text-md-on-surface-muted max-w-[40ch]">
              Try clearing your search term or selecting a different visiting day or branch.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 inline-flex items-center gap-2 h-10 px-5 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="rounded-2xl bg-md-surface-high border border-md-outline p-5 flex flex-col justify-between gap-4 hover:border-md-primary/60 hover:shadow-m3-sm transition-all"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[0.7rem] font-bold uppercase tracking-wider ${
                        doc.branch === 'gayatri'
                          ? 'text-md-primary'
                          : doc.branch === 'verma'
                            ? 'text-md-secondary'
                            : 'text-md-on-surface-muted'
                      }`}
                    >
                      {doc.branchLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-md-on-surface leading-snug">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-semibold text-md-primary mt-0.5">{doc.specialty}</p>
                  </div>

                  <p className="text-xs sm:text-[0.82rem] leading-relaxed text-md-on-surface-muted">
                    {doc.qual}
                    {doc.reg ? (
                      <>
                        <br />
                        <span className="font-medium text-md-on-surface/85 tabular-nums">
                          {doc.reg}
                        </span>
                      </>
                    ) : null}
                  </p>
                </div>

                <div className="pt-3 border-t border-md-outline/70 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-md-on-surface tabular-nums">
                    <CalendarClock
                      className="w-4 h-4 text-md-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span>{doc.schedule}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestDoctorSlot(doc)}
                    className="w-full h-10 rounded-full bg-md-primary-container text-md-on-primary-container hover:bg-md-primary hover:text-md-on-primary text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Request Slot
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
