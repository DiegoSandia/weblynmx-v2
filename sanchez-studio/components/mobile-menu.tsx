"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONTACT, NAV_LINKS } from "@/lib/site";
import { WhatsAppCta } from "./whatsapp-cta";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Menú de secciones para celular y tablet.
 *
 * De lg en adelante los enlaces viven en la barra; abajo de eso no cabían y la
 * página son nueve pantallas, así que el visitante que buscaba una sección
 * concreta no tenía más remedio que recorrerla entera.
 *
 * No es un hamburguesa genérico: el panel usa la misma tipografía display del
 * sitio y numera las secciones igual que la página, de modo que al abrirlo se
 * ve el índice completo del sitio de un vistazo.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Esc cierra, y al cerrar el foco vuelve al botón que lo abrió.
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      panelRef.current?.focus();
    } else if (document.activeElement === document.body) {
      triggerRef.current?.focus();
    }
  }, [open]);

  /*
    El fondo se queda quieto por tres vías: `data-lenis-prevent` (Lenis ignora
    los gestos que nacen dentro del panel), `overscroll-contain` para el scroll
    nativo, y el bloqueo de <html> para quien tenga el scroll suave apagado por
    reduced-motion.
  */
  useEffect(() => {
    if (!open) return;
    const previo = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previo;
    };
  }, [open]);

  /*
    Al tocar un enlace hay que soltar el bloqueo ANTES de cerrar: Lenis atiende
    el clic en un listener de document, o sea después de este onClick pero
    dentro del mismo evento. Si el desbloqueo esperara al desmontaje del panel,
    Lenis arrancaría el scroll con la página todavía trabada.
  */
  const irASeccion = () => {
    document.documentElement.style.overflow = "";
    setOpen(false);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="relative z-[60] flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-paper/70 backdrop-blur transition-colors duration-300 hover:border-ink lg:hidden"
      >
        {/* Dos líneas que se cruzan al abrir. */}
        <span className="relative block h-[9px] w-[18px]" aria-hidden="true">
          <motion.span
            className="absolute left-0 block h-px w-full bg-ink"
            animate={open ? { top: 4, rotate: 45 } : { top: 0, rotate: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
          />
          <motion.span
            className="absolute left-0 block h-px w-full bg-ink"
            animate={open ? { top: 4, rotate: -45 } : { top: 8, rotate: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            ref={panelRef}
            tabIndex={-1}
            data-lenis-prevent
            initial={{ opacity: 0, y: reduce ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -12 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper outline-none lg:hidden"
          >
            <div className="shell flex min-h-full flex-col pb-10 pt-24 sm:pt-28">
              <nav aria-label="Secciones del sitio">
                <ul className="border-t border-line">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.5,
                        delay: reduce ? 0 : 0.06 + i * 0.05,
                        ease: EASE,
                      }}
                      className="border-b border-line"
                    >
                      <a
                        href={link.href}
                        onClick={irASeccion}
                        className="group flex items-baseline gap-4 py-5"
                      >
                        <span className="text-[0.72rem] tabular-nums tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[clamp(1.6rem,7vw,2.2rem)] leading-tight tracking-[-0.025em]">
                          {link.label}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : 0.06 + NAV_LINKS.length * 0.05,
                }}
                className="mt-auto pt-12"
              >
                <WhatsAppCta origin="menu" className="w-full" />
                <p className="mt-5 text-[0.9rem] text-muted">
                  O marca al{" "}
                  <span className="text-ink">{CONTACT.whatsappDisplay}</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
