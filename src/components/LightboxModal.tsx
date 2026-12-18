import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  isOpen: boolean;
  src: string;
  title: string;
  onClose: () => void;
}

export function LightboxModal({ isOpen, src, title, onClose }: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxCaption"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-40 bg-[#08100e]/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center band-dark"
    >
      <div className="w-full max-w-[920px] rounded-3xl overflow-hidden border border-md-outline-dark bg-md-surface-dark shadow-m3-lg flex flex-col">
        <div className="max-h-[75vh] bg-md-surface-dark-2 flex items-center justify-center overflow-hidden">
          <SafeImage
            src={src}
            alt={title}
            className="w-full h-full max-h-[75vh] object-contain"
          />
        </div>
        <div className="px-5 py-3.5 bg-md-surface-dark border-t border-md-outline-dark flex items-center justify-between gap-4">
          <span
            id="lightboxCaption"
            className="text-sm font-semibold text-md-on-dark leading-snug"
          >
            {title}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="w-10 h-10 rounded-full border border-md-outline-dark bg-md-surface-dark-2 text-md-on-dark hover:bg-md-surface-dark-3 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
