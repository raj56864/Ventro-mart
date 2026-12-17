import React, { useEffect, useState } from "react";

type ToastMessage = { title: string; description?: string };

const toastEvent = "ventro-mart:toast";

export function toast(message: ToastMessage) {
  window.dispatchEvent(new CustomEvent(toastEvent, { detail: message }));
}

export function ToastStatus() {
  const [message, setMessage] = useState<ToastMessage | null>(null);

  useEffect(() => {
    let timeout: number | undefined;

    function showToast(event: Event) {
      window.clearTimeout(timeout);
      setMessage((event as CustomEvent<ToastMessage>).detail);
      timeout = window.setTimeout(() => setMessage(null), 4000);
    }

    window.addEventListener(toastEvent, showToast);
    return () => {
      window.removeEventListener(toastEvent, showToast);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div role="status" aria-atomic="true" className="pointer-events-none fixed inset-x-4 bottom-20 z-50 mx-auto max-w-sm">
      {message && (
        <div className="rounded-2xl bg-emerald-950 px-4 py-3 text-sm text-white shadow-lg">
          <p className="font-semibold">{message.title}</p>
          {message.description && <p className="text-emerald-100">{message.description}</p>}
        </div>
      )}
    </div>
  );
}
