import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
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
  HELPLINES,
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

    const refId = `GMS-${Math.floor(1000 + Math.random() * 9000)}`;
    const summary = [
      `Ref: ${refId}`,
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Service: ${service}`,
      `Location: ${branch}`,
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
          {/* 1-Column Accessible Form */}
          <div className="lg:col-span-7 rounded-3xl bg-md-surface-high border-[1.5px] border-md-outline p-6 sm:p-8 shadow-m3-sm">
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
                  Used only so our counter can confirm your timing or medicine availability.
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
                    onClick={() => onCopy(summaryText, 'Booking summary copied')}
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
