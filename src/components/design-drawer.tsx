"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";

const HASH = "#design";

/**
 * The design side, kept off the engineering page. A folder tab sticks out of
 * the right edge of the screen; pulling it slides the design files in over
 * the page. Esc, the close button or a click outside put them away again.
 * The drawer also opens straight from a link to /#design.
 */
export function DesignDrawer({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    if (location.hash !== HASH) history.replaceState(null, "", HASH);
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      if (location.hash === HASH) {
        history.replaceState(null, "", location.pathname + location.search);
      }
      tabRef.current?.focus();
    };
    const onHash = () => {
      if (location.hash === HASH) open();
    };
    dialog.addEventListener("close", onClose);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      dialog.removeEventListener("close", onClose);
      window.removeEventListener("hashchange", onHash);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        ref={tabRef}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="design-drawer"
        className="group fixed top-[38%] right-0 z-30 flex translate-x-1 items-center gap-2 rounded-l-[10px] border border-r-0 border-ink bg-kraft px-2 py-4 font-mono text-[0.6875rem] tracking-[0.16em] uppercase shadow-[-3px_3px_0_var(--ink)] motion-safe:transition-transform motion-safe:duration-300 hover:translate-x-0 hover:text-accent focus-visible:translate-x-0 sm:px-2.5 sm:py-5 sm:text-[0.75rem]"
      >
        <span className="flex items-center gap-2 [writing-mode:vertical-rl]">
          <span
            aria-hidden="true"
            className="inline-block size-1.5 bg-accent motion-safe:transition-transform motion-safe:duration-300 group-hover:rotate-45"
          />
          Design files
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id="design-drawer"
        aria-labelledby="design-drawer-title"
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself.
          if (event.target === event.currentTarget) close();
        }}
        className="design-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[min(1120px,100%)] overflow-y-auto border-l border-ink bg-paper p-0 text-ink"
      >
        <div className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-line bg-paper px-5 py-3 sm:px-8 lg:px-10">
          <p className="flex items-center gap-2 font-mono text-[0.8125rem] tracking-[0.16em] text-mute uppercase">
            <span
              aria-hidden="true"
              className="inline-block size-1.5 bg-accent"
            />
            The other half
          </p>
          <button
            type="button"
            onClick={close}
            className="link font-mono text-[0.8125rem] tracking-[0.14em] uppercase"
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="px-5 pt-10 pb-20 sm:px-8 lg:px-10">
          <div className="h-px w-full bg-ink" aria-hidden="true" />
          <h2
            id="design-drawer-title"
            className="mt-8 font-display text-[clamp(2.6rem,5vw,4.25rem)] leading-[0.92] font-medium tracking-[-0.03em]"
          >
            Design files
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-snug text-soft">
            Alongside engineering, I design. This is that side of the work, kept
            the way I keep it: in folders.
          </p>
          <div className="mt-12">{children}</div>
        </div>
      </dialog>
    </>
  );
}
