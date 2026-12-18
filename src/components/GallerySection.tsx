import { Camera, Clock, Home, Wallet, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onOpenLightbox: (src: string, title: string, trigger?: HTMLElement | null) => void;
}

const TRUST_ITEMS = [
  {
    id: 'hours',
    icon: Clock,
    title: 'Open 24 Hours at Main Shop',
    desc: 'Gayatri Medical Store stays open Monday through Sunday for late-night hospital and emergency prescriptions.',
  },
  {
    id: 'payments',
    icon: Wallet,
    title: 'Paytm, UPI & Affordable Medicines',
    desc: 'Cash and Paytm/UPI QR payments accepted; local Justdial & Google reviewers highlight responsive staff and affordable care.',
  },
  {
    id: 'home-collection',
    icon: Home,
    title: 'Home Sample Collection',
    desc: "Schedule blood, urine, or routine pathology collection from home through Verma Diagnostic Centre's lab desk.",
  },
];

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-14 sm:py-16 lg:py-20 bg-md-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px] mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
            <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
            Real Storefronts &amp; Signage
          </span>
          <h2 className="font-display font-bold tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-md-on-surface mb-2.5">
            Visit us near Uttar Latabari Rural Hospital
          </h2>
          <p className="text-[0.975rem] leading-relaxed text-md-on-surface-muted">
            Tap any photo to inspect storefront signage, services, and branch details up close.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => onOpenLightbox(item.src, item.lightboxTitle, e.currentTarget)}
              className="group text-left rounded-2xl overflow-hidden bg-md-surface-high border border-md-outline hover:border-md-primary/60 hover:shadow-m3-sm transition-all flex flex-col cursor-pointer"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  item.id === 'verma'
                    ? 'aspect-[3/1] bg-md-surface-high'
                    : 'aspect-[4/3] bg-md-surface-dark-2'
                }`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`w-full h-full transition-transform duration-300 ${
                    item.id === 'verma'
                      ? 'object-cover object-center'
                      : 'object-cover group-hover:scale-[1.04]'
                  }`}
                />
                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-md-surface-dark/80 border border-md-outline-dark text-md-on-dark grid place-items-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4 flex flex-col gap-0.5">
                <strong className="font-display text-sm font-bold text-md-on-surface leading-snug">
                  {item.title}
                </strong>
                <span className="text-xs text-md-on-surface-muted leading-snug">
                  {item.caption}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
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
      </div>
    </section>
  );
}
