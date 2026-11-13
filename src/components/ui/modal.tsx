"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog. */
  label: string;
  variant?: "center" | "drawer" | "top";
  /** Max width in px for centred dialogs. */
  width?: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * Modal built on the native <dialog>: the browser handles focus trapping, Esc,
 * and making the page behind inert. Content stays mounted while it animates out.
 */
export function Modal({ open, onClose, label, variant = "center", width, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open) {
      setMounted(true);
      if (!d.open) d.showModal();
    } else if (d.open) {
      d.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="modal"
      data-variant={variant}
      aria-label={label}
      style={width ? ({ "--modal-w": `${width}px` } as React.CSSProperties) : undefined}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div
        className={cn(
          "relative flex max-h-[inherit] flex-col overflow-hidden border border-line-strong bg-panel shadow-pop",
          variant === "drawer" ? "h-full rounded-t-3xl sm:rounded-none sm:border-y-0 sm:border-r-0" : "rounded-3xl",
          className,
        )}
      >
        {mounted || open ? children : null}
      </div>
    </dialog>
  );
}

export function ModalClose({ onClose, className }: { onClose: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-white/[0.08] hover:text-fg",
        className,
      )}
    >
      <X size={18} />
    </button>
  );
}
