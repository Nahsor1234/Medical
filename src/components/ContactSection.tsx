import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Leaf,
  MapPin,
  MessageSquarePlus,
  Microscope,
  Phone,
  Pill,
  Send,
  Stethoscope,
  User,
  X,
} from 'lucide-react';
import { BOOKING_SERVICES, HELPLINES } from '../data/storeData';

const SERVICE_META: Record<
  string,
  {
    shortLabel: string;
    branchShort: string;
    defaultLocation: string;
    detailsLabel: string;
    placeholder: string;
    icon: typeof Stethoscope;
  }
> = {
  'Doctor Consultation': {
    shortLabel: 'Doctor Consultation',
    branchShort: 'OPD Slot • All Branches',
    defaultLocation: 'Assigned based on selected doctor (Gayatri / Verma / Radhika)',
    detailsLabel: 'Doctor Name or Specialty',
    placeholder: 'e.g. Dr. Mrinmoy Bairagi (Tuesday 4 PM) or Child Specialist...',
    icon: Stethoscope,
  },
  'Lab Test / Home Sample Collection': {
    shortLabel: 'Lab Test / Home Collection',
    branchShort: 'Verma Diagnostic',
    defaultLocation: 'Verma Diagnostic Centre (Branch)',
    detailsLabel: 'Tests or Scan Details',
    placeholder: 'e.g. Ultrasound (USG), Digital X-Ray, or blood test home collection...',
    icon: Microscope,
  },
  'Medicine Availability Check': {
    shortLabel: 'Medicine Check',
    branchShort: 'Gayatri 24×7 Main',
    defaultLocation: 'M/s Gayatri Medical Store (Main Shop)',
    detailsLabel: 'Medicine Name or Details',
    placeholder: 'e.g. Medicine name, strength, or quantity needed...',
    icon: Pill,
  },
  'Homoeopathy Enquiry': {
    shortLabel: 'Homoeopathy',
    branchShort: 'Radhika Homeo',
    defaultLocation: 'M/s Radhika Homeo Pharmacy (Branch)',
    detailsLabel: 'Remedy or Consultation Details',
    placeholder: 'e.g. Remedy name, potency, or Dr. Soumita Kundu consultation...',
    icon: Leaf,
  },
};

function resolveLocation(service: string, doctorBranch: string): string {
  if (service === 'Doctor Consultation') {
    return doctorBranch || SERVICE_META[service].defaultLocation;
  }
  return SERVICE_META[service]?.defaultLocation ?? 'M/s Gayatri Medical Store (Main Shop)';
}

export interface BookingPrefill {
  id: number;
  service: string;
  branch: string;
  details: string;
}

interface ContactSectionProps {
  prefill: BookingPrefill | null;
  onCopy: (text: string, label: string) => void;
  onNotify: (msg: string) => void;
}

function isValidIndianMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return /^[6-9]\d{9}$/.test(digits.slice(1));
  }
  return false;
}

export function ContactSection({ prefill, onCopy, onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(BOOKING_SERVICES[0].value);
  const [doctorBranch, setDoctorBranch] = useState('');
  const [details, setDetails] = useState('');
  const [prefillBanner, setPrefillBanner] = useState('');

  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [summaryText, setSummaryText] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setService(prefill.service);
    setDoctorBranch(prefill.service === 'Doctor Consultation' ? prefill.branch : '');
    setDetails(prefill.details);
    setPrefillBanner(prefill.details);
    const timer = window.setTimeout(() => {
      nameRef.current?.focus({ preventScroll: true });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [prefill]);

  const activeMeta = SERVICE_META[service] ?? SERVICE_META['Doctor Consultation'];
  const resolvedLocation = resolveLocation(service, doctorBranch);

  function validateName(val: string) {
    const ok = val.trim().length >= 2;
    setNameError(!ok);
    return ok;
  }

  function validatePhone(val: string) {
    const ok = isValidIndianMobile(val);
    setPhoneError(!ok);
    return ok;
  }

  function handleSelectService(nextService: string) {
    setService(nextService);
    if (nextService !== 'Doctor Consultation') {
      setDoctorBranch('');
    }
    if (prefillBanner && prefill?.service !== nextService) {
      setPrefillBanner('');
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const okName = validateName(name);
    const okPhone = validatePhone(phone);
    if (!okName) {
      nameRef.current?.focus();
      return;
    }
    if (!okPhone) {
      phoneRef.current?.focus();
      return;
    }

    const refId = `GMS-${Math.floor(1000 + Math.random() * 9000)}`;
    const summary = [
      `Ref: ${refId}`,
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Service: ${service}`,
      `Location: ${resolvedLocation}`,
      `Details: ${details.trim() || 'General enquiry'}`,
    ].join('\n');

    setSummaryText(summary);
    onNotify(`Booking summary ${refId} ready`);

    window.setTimeout(() => {
      confirmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  const whatsappHref = summaryText
    ? `https://wa.me/917363099741?text=${encodeURIComponent('Hello Gayatri Medical Store,\n' + summaryText)}`
    : 'https://wa.me/917363099741';

  return (
    <section
      id="contact"
      className="py-14 sm:py-16 lg:py-20 bg-md-bg border-t border-md-outline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
            <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            Appointments &amp; Enquiries
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-surface mb-2.5">
            Request a doctor slot, lab test, or medicine check
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-surface-muted">
            Fill out the quick form to generate a ready-to-send WhatsApp booking summary, or call
            our main pharmacy and lab desks directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Redesigned High-Contrast Booking Form */}
          <div className="lg:col-span-7 rounded-3xl bg-md-surface-high border-[1.5px] border-md-outline p-5 sm:p-7 shadow-m3-sm">
            {prefillBanner && (
              <div className="mb-5 p-3.5 rounded-2xl bg-md-primary-container border-[1.5px] border-md-primary/25 flex items-start gap-3">
                <span
                  className="w-9 h-9 rounded-xl bg-md-primary text-md-primary-on-dark grid place-items-center shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <CalendarCheck className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[0.68rem] font-extrabold uppercase tracking-wider text-md-secondary mb-0.5">
                    Selected Request
                  </span>
                  <p className="text-sm font-bold text-md-primary leading-snug">
                    {prefillBanner}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPrefillBanner('');
                    setDoctorBranch('');
                    setDetails('');
                  }}
                  aria-label="Clear selected request"
                  className="w-8 h-8 rounded-full bg-white text-md-primary border border-md-primary/20 hover:bg-md-surface inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              {/* Step 1: Your Details */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-6 h-6 rounded-full bg-md-primary text-md-primary-on-dark text-xs font-extrabold grid place-items-center shrink-0"
                  >
                    1
                  </span>
                  <h3 className="font-display text-[0.95rem] font-bold text-md-primary">
                    Your Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="patientName"
                      className="inline-flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wider text-md-primary"
                    >
                      <User className="w-3.5 h-3.5 text-md-secondary shrink-0" aria-hidden="true" />
                      Patient / Caller Name
                    </label>
                    <input
                      ref={nameRef}
                      type="text"
                      id="patientName"
                      name="patientName"
                      autoComplete="name"
                      placeholder="e.g. Rajesh Barman"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (nameError) validateName(e.target.value);
                      }}
                      onBlur={() => validateName(name)}
                      aria-invalid={nameError}
                      aria-describedby={nameError ? 'name-error' : undefined}
                      required
                      className={`w-full h-12 px-4 rounded-xl bg-white border-[1.5px] text-base sm:text-[0.95rem] font-medium text-md-primary placeholder:text-md-on-surface-muted/85 placeholder:font-normal focus:outline-none focus:ring-2 transition-colors ${
                        nameError
                          ? 'border-md-error bg-md-error-bg/20 focus:ring-md-error/20'
                          : 'border-md-outline focus:border-md-primary focus:ring-md-primary/15'
                      }`}
                    />
                    {nameError && (
                      <span
                        id="name-error"
                        className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-md-error-bg/60 text-xs font-semibold text-md-error"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Please enter your name.
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="patientPhone"
                      className="inline-flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wider text-md-primary"
                    >
                      <Phone className="w-3.5 h-3.5 text-md-secondary shrink-0" aria-hidden="true" />
                      Mobile Number
                    </label>
                    <input
                      ref={phoneRef}
                      type="tel"
                      id="patientPhone"
                      name="patientPhone"
                      autoComplete="tel"
                      inputMode="numeric"
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) validatePhone(e.target.value);
                      }}
                      onBlur={() => validatePhone(phone)}
                      aria-invalid={phoneError}
                      aria-describedby={phoneError ? 'phone-error phone-help' : 'phone-help'}
                      required
                      className={`w-full h-12 px-4 rounded-xl bg-white border-[1.5px] text-base sm:text-[0.95rem] font-medium text-md-primary placeholder:text-md-on-surface-muted/85 placeholder:font-normal focus:outline-none focus:ring-2 transition-colors tabular-nums ${
                        phoneError
                          ? 'border-md-error bg-md-error-bg/20 focus:ring-md-error/20'
                          : 'border-md-outline focus:border-md-primary focus:ring-md-primary/15'
                      }`}
                    />
                    {phoneError ? (
                      <span
                        id="phone-error"
                        className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-md-error-bg/60 text-xs font-semibold text-md-error"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Enter a valid 10-digit number.
                      </span>
                    ) : (
                      <span id="phone-help" className="text-[0.72rem] text-md-on-surface-muted">
                        Used only to confirm your slot or medicine.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 2: What You Need (Auto-matched branch, no conflicting table) */}
              <div className="pt-5 border-t border-md-outline/80 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-6 h-6 rounded-full bg-md-primary text-md-primary-on-dark text-xs font-extrabold grid place-items-center shrink-0"
                  >
                    2
                  </span>
                  <h3 className="font-display text-[0.95rem] font-bold text-md-primary">
                    What Do You Need?
                  </h3>
                </div>

                <div
                  className="grid grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-label="Select a service"
                >
                  {BOOKING_SERVICES.map((opt) => {
                    const meta = SERVICE_META[opt.value] ?? SERVICE_META['Doctor Consultation'];
                    const Icon = meta.icon;
                    const selected = service === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleSelectService(opt.value)}
                        className={`relative text-left p-2.5 sm:px-3 sm:py-2.5 rounded-xl border-[1.5px] flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-md-primary-container border-md-primary text-md-primary shadow-m3-sm'
                            : 'bg-white border-md-outline text-md-primary hover:border-md-primary/55 hover:bg-md-surface'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full sm:w-auto shrink-0">
                          <span
                            aria-hidden="true"
                            className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 transition-colors ${
                              selected
                                ? 'bg-md-primary-on-dark text-md-primary border border-md-primary/20'
                                : 'bg-md-surface text-md-secondary border border-md-outline/60'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span
                            aria-hidden="true"
                            className={`sm:hidden w-4 h-4 rounded-full grid place-items-center border-[1.5px] ${
                              selected
                                ? 'bg-md-primary border-md-primary text-md-primary-on-dark'
                                : 'border-md-outline bg-transparent'
                            }`}
                          >
                            {selected && <Check className="w-2.5 h-2.5 stroke-[3.25]" />}
                          </span>
                        </div>
                        <span className="min-w-0 flex-1 sm:pr-5">
                          <span className="block font-display text-[0.79rem] sm:text-[0.84rem] font-bold leading-tight text-md-primary">
                            {meta.shortLabel}
                          </span>
                          <span
                            className={`block text-[0.68rem] sm:text-[0.7rem] font-semibold mt-0.5 leading-tight ${
                              selected ? 'text-md-secondary' : 'text-md-on-surface-muted'
                            }`}
                          >
                            {meta.branchShort}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`hidden sm:grid w-4 h-4 rounded-full place-items-center absolute right-2.5 top-1/2 -translate-y-1/2 border-[1.5px] ${
                            selected
                              ? 'bg-md-primary border-md-primary text-md-primary-on-dark'
                              : 'border-md-outline bg-transparent'
                          }`}
                        >
                          {selected && <Check className="w-2.5 h-2.5 stroke-[3.25]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Read-only Auto-Matched Location Pill */}
                <div className="rounded-2xl bg-md-surface border-[1.5px] border-md-outline/80 px-3.5 py-2.5 flex items-center gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-md-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-[0.82rem] text-md-on-surface-muted leading-snug">
                    Location:{' '}
                    <strong className="font-bold text-md-primary">{resolvedLocation}</strong>
                  </span>
                </div>

                {/* Context-aware Optional Notes */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="bookingDetails"
                      className="inline-flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wider text-md-primary"
                    >
                      <FileText
                        className="w-3.5 h-3.5 text-md-secondary shrink-0"
                        aria-hidden="true"
                      />
                      {activeMeta.detailsLabel}
                    </label>
                    <span className="text-[0.68rem] font-semibold uppercase tracking-wide text-md-on-surface-muted bg-md-surface-dim px-2 py-0.5 rounded-full shrink-0">
                      Optional
                    </span>
                  </div>
                  <textarea
                    id="bookingDetails"
                    name="bookingDetails"
                    rows={3}
                    placeholder={activeMeta.placeholder}
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      if (prefillBanner && e.target.value !== prefillBanner) {
                        setPrefillBanner('');
                      }
                    }}
                    className="w-full p-3.5 rounded-xl bg-white border-[1.5px] border-md-outline text-base sm:text-[0.95rem] font-medium text-md-primary placeholder:text-md-on-surface-muted/85 placeholder:font-normal focus:border-md-primary focus:ring-2 focus:ring-md-primary/15 focus:outline-none transition-colors resize-y min-h-[88px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 sm:h-[52px] rounded-full bg-md-primary text-md-primary-on-dark hover:bg-md-primary-hover text-[0.95rem] font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-m3-sm"
              >
                <CheckCircle2 className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
                Prepare Booking Summary
              </button>
            </form>

            {summaryText && (
              <div
                ref={confirmRef}
                role="status"
                aria-live="polite"
                className="mt-6 p-5 rounded-2xl bg-md-success-bg/60 border-[1.5px] border-md-success/40 text-md-on-surface flex flex-col gap-3"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-md-on-surface">
                    Booking request ready
                  </h3>
                  <p className="text-xs sm:text-sm text-md-on-surface-muted mt-0.5">
                    Share this summary on WhatsApp or call our counter directly to confirm your
                    exact slot:
                  </p>
                </div>
                <pre className="p-3.5 rounded-xl bg-white border border-md-outline text-xs sm:text-[0.82rem] leading-relaxed whitespace-pre-wrap font-body text-md-primary tabular-nums">
                  {summaryText}
                </pre>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-md-primary text-md-primary-on-dark hover:bg-md-primary-hover text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(summaryText, 'Booking summary copied')}
                    className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border-[1.5px] border-md-outline bg-white text-md-primary hover:bg-md-surface text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Copy Summary
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Direct Helplines & Location Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-3xl bg-md-surface-high border-[1.5px] border-md-outline p-6 shadow-m3-sm flex flex-col gap-4">
              <h3 className="font-display text-lg font-bold text-md-on-surface">
                Direct Helplines
              </h3>
              {HELPLINES.map((line) => (
                <div
                  key={line.id}
                  className="p-4 rounded-2xl bg-md-surface border-[1.5px] border-md-outline flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <strong className="block font-display text-base font-bold text-md-on-surface tabular-nums">
                      {line.display}
                    </strong>
                    <span className="block text-xs text-md-on-surface-muted truncate">
                      {line.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:+91${line.raw}`}
                      aria-label={`Call ${line.raw}`}
                      className={`w-10 h-10 rounded-full inline-flex items-center justify-center transition-colors ${
                        line.primary
                          ? 'bg-md-primary text-md-on-primary hover:bg-md-primary-hover'
                          : 'bg-md-primary-container text-md-on-primary-container hover:opacity-90'
                      }`}
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onCopy(line.raw, `Phone number ${line.display} copied`)}
                      aria-label={`Copy ${line.raw}`}
                      className="w-10 h-10 rounded-full border border-md-outline bg-md-surface-high text-md-on-surface hover:bg-md-surface-dim inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-md-surface-high border-[1.5px] border-md-outline p-6 shadow-m3-sm flex flex-col gap-3.5">
              <h3 className="font-display text-lg font-bold text-md-on-surface">
                Location &amp; Landmark
              </h3>
              <p className="text-sm leading-relaxed text-md-on-surface-muted">
                Opposite Uttar Latabari Rural Hospital (R.H. Hospital), Gandhi Nagar, Nimti Road,
                P.O. Kalchini, Uttar Latabari, Dist. Alipurduar, West Bengal —{' '}
                <span className="tabular-nums font-medium text-md-on-surface">
                  735214 / 735217
                </span>
                .
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Gayatri+Medical+Store+Uttar+Latabari+Rural+Hospital+Kalchini+Alipurduar"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-2 h-10 px-4 rounded-full bg-md-primary-container text-md-on-primary-container hover:opacity-90 text-xs font-semibold transition-opacity"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
