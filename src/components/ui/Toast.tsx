"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ToastProps {
  message: string;
  open: boolean;
  onClose: () => void;
}

export function Toast({ message, open, onClose }: ToastProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!open) return;
    const timer = setTimeout(onClose, 1800);
    return () => clearTimeout(timer);
  }, [open, onClose]);

  if (!open || !mounted) {
    return null;
  }

  return createPortal(
    <div className="fixed bottom-4 right-4 z-50 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-2">
      {message}
    </div>,
    document.body
  );
}
