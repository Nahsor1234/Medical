import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Copy,
  MapPin,
  MessageSquarePlus,
  Phone,
  Send,
} from 'lucide-react';
import {
  BOOKING_BRANCH_OPTIONS,
  BOOKING_SERVICES,
  BRANCHES,
  DOCTOR_SERVICE,
  HELPLINES,
  SERVICE_DEFAULT_BRANCH,
  WHATSAPP_URL,
} from '../data/storeData';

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
  const [branch, setBranch] = useState<string>(BOOKING_BRANCH_OPTIONS[0]);
  const [details, setDetails] = useState('');

  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [summaryText, setSummaryText] = useState('');

  // Only a doctor consultation needs the visitor to choose a location;
  // every other service already belongs to one branch.
  const isDoctorService = service === DOCTOR_SERVICE;
  const effectiveBranch = isDoctorService ? branch : (SERVICE_DEFAULT_BRANCH[service] ?? branch);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setService(prefill.service);
    setBranch(prefill.branch);
    setDetails(prefill.details);
    const timer = window.setTimeout(() => {
      nameRef.current?.focus({ preventScroll: true });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [prefill]);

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

    const summary = [
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Service: ${service}`,
      `Location: ${effectiveBranch}`,
      `Details: ${details.trim() || 'General enquiry'}`,
    ].join('\n');

    setSummaryText(summary);
    onNotify('WhatsApp enquiry ready to send');

    window.setTimeout(() => {
      confirmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  const whatsappHref = summaryText
    ? `${WHATSAPP_URL}?text=${encodeURIComponent('Hello Gayatri Medical Store,\n' + summaryText)}`
    : WHATSAPP_URL;

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-14 sm:py-16 lg:py-20 bg-md-bg border-t border-md-outline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
            <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            Appointments &amp; Enquiries
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-surface mb-2.5">
            Enquire about a doctor, lab test, or medicine
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-surface-muted">
            Fill out the form to prepare a WhatsApp message to our counter, or call our main
            pharmacy and lab desks directly.
          </p>
        </div>

        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-md-secondary/40 bg-md-secondary-container text-md-on-secondary-container p-4 text-sm leading-relaxed"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="font-bold">Emergency?</strong> Call 112 or go to the nearest
            hospital — Uttar Latabari Rural Hospital is opposite our main shop. Prescription
            medicines are supplied only against a valid prescription.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* 1-Column Accessible Form */}
          <div className="lg:col-span-7 rounded-3xl bg-md-surface-high border border-md-outline p-6 sm:p-8 shadow-m3-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="patientName"
                  className="text-sm font-semibold text-md-on-surface"
                >
                  Patient or Caller Name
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
                  className={`w-full h-11 px-4 rounded-xl bg-md-surface border text-sm text-md-on-surface placeholder:text-md-on-surface-muted/70 focus:outline-none transition-colors ${
                    nameError
                      ? 'border-md-error bg-md-error-bg/25'
                      : 'border-md-outline focus:border-md-primary'
                  }`}
                />
                {nameError && (
                  <span
                    id="name-error"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-md-error"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Please enter your name.
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="patientPhone"
                  className="text-sm font-semibold text-md-on-surface"
                >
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
                  className={`w-full h-11 px-4 rounded-xl bg-md-surface border text-sm text-md-on-surface placeholder:text-md-on-surface-muted/70 focus:outline-none transition-colors tabular-nums ${
                    phoneError
                      ? 'border-md-error bg-md-error-bg/25'
                      : 'border-md-outline focus:border-md-primary'
                  }`}
                />
                <span id="phone-help" className="text-xs text-md-on-surface-muted">
                  Included in the WhatsApp message so our counter can call you back.
                </span>
                {phoneError && (
                  <span
                    id="phone-error"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-md-error"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Enter a valid 10-digit Indian mobile number.
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="serviceType"
                  className="text-sm font-semibold text-md-on-surface"
                >
                  What do you need?
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-md-surface border border-md-outline text-sm text-md-on-surface focus:border-md-primary focus:outline-none transition-colors"
                >
                  {BOOKING_SERVICES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {isDoctorService && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="bookingBranch"
                    className="text-sm font-semibold text-md-on-surface"
                  >
                    Preferred Location
                  </label>
                  <select
                    id="bookingBranch"
                    name="bookingBranch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-md-surface border border-md-outline text-sm text-md-on-surface focus:border-md-primary focus:outline-none transition-colors"
                  >
                    {BOOKING_BRANCH_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="bookingDetails"
                  className="text-sm font-semibold text-md-on-surface"
                >
                  Doctor Name, Lab Tests, or Medicine Details (optional)
                </label>
                <textarea
                  id="bookingDetails"
                  name="bookingDetails"
                  rows={3}
                  placeholder="e.g. Dr. Mrinmoy Bairagi (Tuesday 4 PM), or Ultrasound + Blood test home collection..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-md-surface border border-md-outline text-sm text-md-on-surface placeholder:text-md-on-surface-muted/70 focus:border-md-primary focus:outline-none transition-colors resize-y min-h-[96px]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                Prepare WhatsApp Enquiry
              </button>
            </form>

            {summaryText && (
              <div
                ref={confirmRef}
                role="status"
                aria-live="polite"
                className="mt-6 p-5 rounded-2xl bg-md-success-bg/60 border border-md-success/40 text-md-on-surface flex flex-col gap-3"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-md-on-surface">
                    Enquiry ready
                  </h3>
                  <p className="text-xs sm:text-sm text-md-on-surface-muted mt-0.5">
                    Nothing is sent until you tap Send on WhatsApp. You can also call our counter
                    to confirm your exact slot:
                  </p>
                </div>
                <pre className="p-3.5 rounded-xl bg-md-surface-high border border-md-outline text-xs sm:text-[0.82rem] leading-relaxed whitespace-pre-wrap font-body text-md-on-surface tabular-nums">
                  {summaryText}
                </pre>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(summaryText, 'Enquiry copied')}
                    className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border border-md-outline bg-md-surface-high text-md-on-surface hover:bg-md-surface-dim text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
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
            <div className="rounded-3xl bg-md-surface-high border border-md-outline p-6 shadow-m3-sm flex flex-col gap-4">
              <h3 className="font-display text-lg font-bold text-md-on-surface">
                Direct Helplines
              </h3>
              {HELPLINES.map((line) => (
                <div
                  key={line.id}
                  className="p-4 rounded-2xl bg-md-surface border border-md-outline flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <strong className="block font-display text-base font-bold text-md-on-surface tabular-nums">
                      {line.display}
                    </strong>
                    <span className="block text-xs text-md-on-surface-muted truncate">
                      {line.label}
                    </span>
                  </div>
                  <a
                    href={`tel:+91${line.raw}`}
                    aria-label={`Call ${line.display}`}
                    className={`shrink-0 h-10 px-4 rounded-full inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${
                      line.primary
                        ? 'bg-md-primary text-md-on-primary hover:bg-md-primary-hover'
                        : 'bg-md-primary-container text-md-on-primary-container hover:opacity-90'
                    }`}
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call
                  </a>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-md-surface-high border border-md-outline p-6 shadow-m3-sm flex flex-col gap-3.5">
              <h3 className="font-display text-lg font-bold text-md-on-surface">
                Location &amp; Landmark
              </h3>
              <p className="text-sm leading-relaxed text-md-on-surface-muted">
                {BRANCHES.gayatri.address}
              </p>
              <iframe
                title="Map showing M/s Gayatri Medical Store opposite Uttar Latabari Rural Hospital, Kalchini"
                src="https://www.google.com/maps?q=Gayatri+Medical+Store+Uttar+Latabari+Rural+Hospital+Kalchini+Alipurduar&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-56 rounded-2xl border border-md-outline bg-md-surface-dim"
              />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${BRANCHES.gayatri.mapQuery}`}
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
