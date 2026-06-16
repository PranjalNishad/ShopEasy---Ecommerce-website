import { useEffect } from "react";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { cn } from "@/utils/cn";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  side?: "left" | "right";
  children: ReactNode;
}

/** Slide-in panel with overlay. Closes on Escape or overlay click. */
export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  children,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--z-drawer)]"
      role="dialog"
      aria-modal="true"
      aria-label={title ?? "Menu"}
    >
      <div
        className="absolute inset-0 bg-black/50 animate-[fade-in-up_.2s_ease]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={cn(
          "absolute top-0 h-full w-[85%] max-w-sm bg-surface shadow-xl flex flex-col",
          side === "right" ? "right-0" : "left-0",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="text-base font-semibold text-content">
            {title ?? "Menu"}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-full text-content hover:bg-surface-muted cursor-pointer"
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
