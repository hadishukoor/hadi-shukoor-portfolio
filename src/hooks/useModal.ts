import { useEffect, useRef } from 'react';

// Native modal dialogs isolate the background and keep nested overlays in the top layer.
export function useModal(open: boolean, close: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!open || !ref.current) return;
    const dialog = ref.current;
    const trigger = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    (dialog.querySelector('[data-modal-close]') as HTMLElement | null)?.focus();
    const cancel = (event: Event) => { event.preventDefault(); event.stopPropagation(); closeRef.current(); };
    dialog.addEventListener('cancel', cancel);
    return () => {
      dialog.removeEventListener('cancel', cancel);
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);
  return ref;
}
