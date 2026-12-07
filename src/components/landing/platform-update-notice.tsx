"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUi } from "@/stores/ui";

const STORAGE_KEY = "xpay:modal:mbway-bizum:v1";

/**
 * Official MB WAY & Bizum announcement modal.
 * Uses official SIBS MB WAY (#DC291E / #111111) and Bizum (#05C3DD) brand vector assets
 * from /public/brands/, with accessible focus management, ESC key close, and persistence.
 */
export function PlatformUpdateNotice() {
  const setAppView = useUi((s) => s.setAppView);
  const [open, setOpen] = React.useState(false);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "dismissed") return;
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = React.useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "dismissed");
    } catch {
      // ignore
    }
  }, []);

  React.useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, dismiss]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-labelledby="xpay-iberia-modal-title"
          aria-describedby="xpay-iberia-modal-desc"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
          >
            {/* Top accent hairline */}
            <div className="h-1 w-full bg-gradient-to-r from-emerald-600 via-lime-500 to-emerald-500" />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-md border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Portugal &amp; Espanha · EUR
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={dismiss}
                  aria-label="Fechar aviso"
                  className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Official Partner Brand Marks with proper clearspace */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="flex h-24 items-center justify-center rounded-lg border border-border bg-white px-6 py-4 dark:bg-slate-900">
                  <img
                    src="/brands/mbway.svg"
                    alt="MB WAY"
                    className="h-11 w-auto object-contain dark:hidden"
                    draggable={false}
                  />
                  <img
                    src="/brands/mbway-dark.svg"
                    alt="MB WAY"
                    className="hidden h-11 w-auto object-contain dark:block"
                    draggable={false}
                  />
                </div>
                <div className="flex h-24 items-center justify-center rounded-lg border border-border bg-white px-6 py-4 dark:bg-slate-900">
                  <img
                    src="/brands/bizum.svg"
                    alt="Bizum"
                    className="h-8 w-auto object-contain"
                    draggable={false}
                  />
                </div>
              </div>

              {/* Official Copy */}
              <div className="mt-6">
                <h2
                  id="xpay-iberia-modal-title"
                  className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                >
                  Novidade! Novas rotas de pagamento MB WAY e Bizum.
                </h2>
                <p
                  id="xpay-iberia-modal-desc"
                  className="mt-2 text-sm leading-relaxed text-muted-foreground"
                >
                  Mais formas de pagar. Mais possibilidades de crescer.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Orquestração unificada em EUR via Stripe Live para operações em Portugal e Espanha, com confirmação em tempo real e reconciliação automática no ledger XPAY.
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button variant="outline" onClick={dismiss}>
                  Fechar
                </Button>
                <Button
                  onClick={() => {
                    dismiss();
                    setAppView("login");
                  }}
                  className="gap-1.5"
                >
                  Acessar Plataforma
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PlatformUpdateNotice;
