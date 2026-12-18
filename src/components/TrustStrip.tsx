import { Clock, Home, Wallet } from 'lucide-react';

const TRUST_ITEMS = [
  {
    id: 'hours',
    icon: Clock,
    title: 'Open 24 hours',
    desc: 'The main pharmacy is open Monday to Sunday, including late-night prescriptions.',
  },
  {
    id: 'payments',
    icon: Wallet,
    title: 'Cash, Paytm & UPI',
    desc: 'Pay by cash or by scanning the Paytm / UPI QR at the counter.',
  },
  {
    id: 'home-collection',
    icon: Home,
    title: 'Home sample collection',
    desc: "Blood, urine or routine pathology samples collected from home by Verma Diagnostic Centre's lab desk.",
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Key facilities" className="py-8 bg-md-surface border-b border-md-outline">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {TRUST_ITEMS.map(({ id, icon: Icon, title, desc }) => (
          <div
            key={id}
            className="p-5 rounded-3xl bg-md-surface-high border border-md-outline flex items-start gap-3.5"
          >
            <span
              className="w-10 h-10 rounded-xl bg-md-primary-container text-md-on-primary-container grid place-items-center shrink-0"
              aria-hidden="true"
            >
              <Icon className="w-5 h-5" />
            </span>
            <div>
              <strong className="block font-display text-[0.975rem] font-bold text-md-on-surface mb-1">
                {title}
              </strong>
              <p className="text-sm leading-relaxed text-md-on-surface-muted">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
