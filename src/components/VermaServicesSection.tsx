import { CalendarPlus, Microscope, ZoomIn } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface VermaServicesSectionProps {
  onOpenLightbox: (src: string, title: string, trigger?: HTMLElement | null) => void;
  onBookService: (serviceName: string) => void;
}

const VERMA_SERVICES = [
  {
    id: 'usg',
    title: 'Ultrasound (USG)',
    sub: 'Abdomen, pregnancy & routine diagnostic scans with specialist radiologists.',
    image: '/images/services/usg.jpg',
    alt: 'Modern ultrasound scanner equipment in a clinical examination room',
  },
  {
    id: 'xray',
    title: 'Digital X-Ray',
    sub: 'High-clarity chest, bone & routine digital radiographs with quick reporting.',
    image: '/images/services/xray.jpg',
    alt: 'Digital posteroanterior chest radiograph X-ray image',
  },
  {
    id: 'dental-xray',
    title: 'Dental Digital X-Ray',
    sub: 'Targeted dental panoramic and root imaging for accurate jaw evaluation.',
    image: '/images/services/dental-xray.jpg',
    alt: 'Dental panoramic digital X-ray radiograph showing teeth and jaw',
  },
  {
    id: 'ecg',
    title: 'Digital ECG (12 Leads)',
    sub: '12-lead electrocardiogram recording for rapid cardiac rhythm screening.',
    image: '/images/services/ecg.jpg',
    alt: 'Normal 12-lead ECG electrocardiogram chart printout',
  },
  {
    id: 'echo',
    title: 'Echocardiography (Eco-Cardiography)',
    sub: 'Cardiac ultrasound imaging to assess heart chambers, valves & function.',
    image: '/images/services/echo.jpg',
    alt: 'Four-chamber cardiac echocardiogram ultrasound scan',
  },
  {
    id: 'pathology',
    title: 'Pathology (Blood, Urine & Stool testing)',
    sub: 'Daily diagnostic sample testing with home sample collection available.',
    image: '/images/services/pathology.jpg',
    alt: 'Color-coded clinical laboratory blood collection vials',
  },
] as const;

export function VermaServicesSection({
  onOpenLightbox,
  onBookService,
}: VermaServicesSectionProps) {
  return (
    <section
      id="verma-services"
      className="py-12 sm:py-14 lg:py-16 bg-md-surface border-t border-md-outline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-md-primary mb-2">
              <Microscope className="w-4 h-4 shrink-0" aria-hidden="true" />
              Verma Diagnostic Centre • Branch
            </span>
            <h2 className="font-display font-bold tracking-tight text-[clamp(1.55rem,2.8vw,2.15rem)] leading-tight text-md-on-surface mb-1.5">
              Our Verma Diagnostic Centre Services
            </h2>
            <p className="text-[0.95rem] leading-relaxed text-md-on-surface-muted">
              Imaging, cardiac diagnostics, and clinical pathology near Uttar Latabari Rural
              Hospital, Kalchini. Tap any service photo to inspect it closely.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookService('Diagnostic Test / Home Sample Collection')}
            className="self-start sm:self-auto inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-md-primary text-md-on-primary hover:bg-md-primary-hover text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CalendarPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Book Lab / Scan Slot
          </button>
        </div>

        {/* 6 Services Grid (2 per row, 3 rows) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {VERMA_SERVICES.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl overflow-hidden bg-md-surface-high border border-md-outline hover:border-md-primary/60 hover:shadow-m3-sm transition-all flex flex-col"
            >
              <button
                type="button"
                onClick={(e) =>
                  onOpenLightbox(
                    service.image,
                    `Verma Diagnostic Centre — ${service.title}`,
                    e.currentTarget
                  )
                }
                aria-label={`View larger image for ${service.title}`}
                className="relative block w-full aspect-[16/10] overflow-hidden bg-md-surface-dim group cursor-pointer"
              >
                <SafeImage
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-md-surface-dark/80 border border-md-outline-dark text-md-on-dark grid place-items-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>

              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-1.5">
                <div>
                  <h3 className="font-display text-[0.84rem] sm:text-[0.98rem] font-bold text-md-on-surface leading-snug mb-0.5 sm:mb-1">
                    {service.title}
                  </h3>
                  <p className="text-[0.72rem] sm:text-[0.82rem] leading-relaxed text-md-on-surface-muted">
                    {service.sub}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
