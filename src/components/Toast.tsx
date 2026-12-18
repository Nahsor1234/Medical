interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-md-surface-dark-2 text-md-on-dark border border-md-outline-dark shadow-m3-lg text-sm font-medium transition-all duration-200 pointer-events-none whitespace-nowrap max-w-[calc(100vw-32px)] truncate ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      {message}
    </div>
  );
}
