import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { BranchesSection } from './components/BranchesSection';
import { VermaServicesSection } from './components/VermaServicesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { ContactSection, type BookingPrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import {
  BOOKING_BRANCH_OPTIONS,
  BRANCHES,
  DOCTOR_SERVICE,
  type BranchId,
  type Doctor,
} from './data/storeData';

function getBookingBranchOption(branchId: BranchId): string {
  if (branchId === 'verma') return BOOKING_BRANCH_OPTIONS[1];
  if (branchId === 'radhika') return BOOKING_BRANCH_OPTIONS[2];
  return BOOKING_BRANCH_OPTIONS[0];
}

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const prefillSeqRef = useRef(0);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    (text: string, label?: string) => {
      const msg = label || 'Copied to clipboard';
      const fallbackCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', 'true');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(msg);
        } catch {
          showToast('Copy not supported here');
        }
        document.body.removeChild(ta);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    },
    [showToast]
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const scrollToContactWithPrefill = useCallback(
    (service: string, branch: string, details: string, toastMessage?: string) => {
      prefillSeqRef.current += 1;
      setPrefill({ id: prefillSeqRef.current, service, branch, details });
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (toastMessage) showToast(toastMessage);
    },
    [showToast]
  );

  const handleEnquireBranch = useCallback(
    (branchId: BranchId) => {
      const b = BRANCHES[branchId];
      const service =
        branchId === 'verma'
          ? 'Lab Test / Home Sample Collection'
          : branchId === 'radhika'
            ? 'Homoeopathy Enquiry'
            : 'Medicine Availability Check';
      scrollToContactWithPrefill(
        service,
        getBookingBranchOption(branchId),
        `Enquiry regarding ${b.name}`,
        `Form set for ${b.shortName}`
      );
    },
    [scrollToContactWithPrefill]
  );

  const handleRequestDoctorSlot = useCallback(
    (doctor: Doctor) => {
      scrollToContactWithPrefill(
        DOCTOR_SERVICE,
        getBookingBranchOption(doctor.branch),
        `Appointment request for ${doctor.name} (${doctor.specialty} — ${doctor.schedule})`,
        `Selected ${doctor.name}`
      );
    },
    [scrollToContactWithPrefill]
  );

  return (
    <div className="min-h-screen flex flex-col bg-md-bg text-md-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-md-primary focus:text-md-on-primary focus:font-semibold focus:shadow-m3-md"
      >
        Skip to main content
      </a>

      <Header
        drawerOpen={drawerOpen}
        onOpenDrawer={() => setDrawerOpen(true)}
        onCloseDrawer={() => setDrawerOpen(false)}
      />

      <main id="main-content" className="flex-1">
        <Hero />

        <TrustStrip />

        <BranchesSection onEnquireBranch={handleEnquireBranch} />

        <VermaServicesSection
          onBookService={(serviceName) =>
            scrollToContactWithPrefill(
              'Lab Test / Home Sample Collection',
              BOOKING_BRANCH_OPTIONS[1],
              serviceName,
              'Form set for Verma Diagnostic Centre'
            )
          }
        />

        <DoctorsSection onRequestDoctorSlot={handleRequestDoctorSlot} />

        <ContactSection prefill={prefill} onCopy={copyText} onNotify={showToast} />
      </main>

      <Footer />

      <Toast message={toastMsg} visible={toastVisible} />
    </div>
  );
}
