import { CalendarPlus, Microscope } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface VermaServicesSectionProps {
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
              Hospital, Kalchini.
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
              className="rounded-2xl overflow-hidden bg-md-surface-high border-[1.5px] border-md-outline transition-colors flex flex-col"
            >
              <div className="relative block w-full aspect-[16/10] overflow-hidden bg-md-surface-dim">
                <SafeImage
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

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
