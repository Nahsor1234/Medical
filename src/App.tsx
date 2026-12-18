import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BranchesSection } from './components/BranchesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection, type BookingPrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { Toast } from './components/Toast';
import {
  BRANCHES,
  type BranchId,
  type Doctor,
  type ThemeMode,
} from './data/storeData';

const THEME_STORAGE_KEY = 'gayatri_m3_theme';

function readInitialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'balanced' || stored === 'dusk' || stored === 'daylight') {
      return stored;
    }
  } catch {
    // Ignore storage errors (e.g. private mode)
  }
  return 'balanced';
}

function getBookingBranchOption(branchId: BranchId): string {
  if (branchId === 'verma') return 'Verma Diagnostic Centre (Branch)';
  if (branchId === 'radhika') return 'M/s Radhika Homeo Pharmacy (Branch)';
  return 'M/s Gayatri Medical Store (Main Shop)';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [activeBranch, setActiveBranch] = useState<BranchId>('gayatri');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [lightbox, setLightbox] = useState<{ open: boolean; src: string; title: string }>({
    open: false,
    src: '',
    title: '',
  });

  const toastTimerRef = useRef<number | null>(null);
  const lastLightboxTriggerRef = useRef<HTMLElement | null>(null);
  const prefillSeqRef = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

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

  const openLightbox = useCallback(
    (src: string, title: string, trigger?: HTMLElement | null) => {
      lastLightboxTriggerRef.current = trigger ?? null;
      setLightbox({ open: true, src, title });
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, open: false }));
    window.setTimeout(() => {
      lastLightboxTriggerRef.current?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (lightbox.open) {
          closeLightbox();
        } else if (drawerOpen) {
          setDrawerOpen(false);
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.open, drawerOpen, closeLightbox]);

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
        'Doctor Consultation',
        getBookingBranchOption(doctor.branch),
        `Appointment request for ${doctor.name} (${doctor.specialty} — ${doctor.schedule})`,
        `Selected ${doctor.name}`
      );
    },
    [scrollToContactWithPrefill]
  );

  const handleToggleTest = useCallback((label: string) => {
    setSelectedTests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  }, []);

  const handleBookSelectedTests = useCallback(() => {
    const details =
      selectedTests.length > 0
        ? `Requested tests / home sample collection: ${selectedTests.join(', ')}`
        : 'Home Sample Collection / Pathology test booking enquiry';
    scrollToContactWithPrefill(
      'Lab Test / Home Sample Collection',
      'Verma Diagnostic Centre (Branch)',
      details,
      selectedTests.length > 0
        ? `${selectedTests.length} test${selectedTests.length === 1 ? '' : 's'} added to booking form`
        : 'Form ready for Verma Diagnostic Centre'
    );
  }, [selectedTests, scrollToContactWithPrefill]);

  return (
    <div className="min-h-screen flex flex-col bg-md-bg text-md-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-md-primary focus:text-md-on-primary focus:font-semibold focus:shadow-m3-md"
      >
        Skip to main content
      </a>

      <Header
        theme={theme}
        onThemeChange={setTheme}
        drawerOpen={drawerOpen}
        onOpenDrawer={() => setDrawerOpen(true)}
        onCloseDrawer={() => setDrawerOpen(false)}
      />

      <main id="main-content" className="flex-1">
        <Hero
          theme={theme}
          onThemeChange={setTheme}
          onCopy={copyText}
          onOpenLightbox={openLightbox}
        />

        <BranchesSection
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
          onEnquireBranch={handleEnquireBranch}
          onOpenLightbox={openLightbox}
        />

        <DoctorsSection onRequestDoctorSlot={handleRequestDoctorSlot} />

        <DiagnosticsSection
          selectedTests={selectedTests}
          onToggleTest={handleToggleTest}
          onBookSelected={handleBookSelectedTests}
          onOpenLightbox={openLightbox}
        />

        <GallerySection onOpenLightbox={openLightbox} />

        <ContactSection
          prefill={prefill}
          onCopy={copyText}
          onNotify={showToast}
        />
      </main>

      <Footer onJumpBranch={setActiveBranch} />

      <LightboxModal
        isOpen={lightbox.open}
        src={lightbox.src}
        title={lightbox.title}
        onClose={closeLightbox}
      />

      <Toast message={toastMsg} visible={toastVisible} />
    </div>
  );
}
