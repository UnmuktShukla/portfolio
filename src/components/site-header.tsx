"use client";

import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/lib/content";

const sectionIds = ["top", "work", "record", "about", "disciplines", "contact"];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);

  // One scroll handler: reading progress, which section is in view,
  // and whether to offer the way back to the top.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > window.innerHeight * 0.9);

      let here = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          here = id;
        }
      }
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        here = "contact";
      }
      setCurrent(here);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // "Disciplines" sits under About in the top nav.
  const activeHref = `#${current === "disciplines" ? "about" : current}`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-3 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="group flex items-center gap-2 font-mono text-[0.8125rem] tracking-[0.16em] uppercase"
          >
            <span
              aria-hidden="true"
              className="inline-block size-2 bg-accent motion-safe:transition-transform motion-safe:duration-300 group-hover:rotate-45"
            />
            Unmukt Shukla
          </a>

          <nav aria-label="Page" className="hidden items-center gap-7 md:flex">
            {nav.map((item) => {
              const on = item.href === activeHref;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={on ? "location" : undefined}
                  className={`relative py-1 font-mono text-[0.8125rem] tracking-[0.14em] uppercase transition-colors duration-150 hover:text-accent ${
                    on ? "text-accent" : ""
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent motion-safe:transition-transform motion-safe:duration-300 ${
                      on ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
            <a
              href={profile.github}
              className="font-mono text-[0.8125rem] tracking-[0.14em] uppercase transition-colors duration-150 hover:text-accent"
              target="_blank"
              rel="me noreferrer"
            >
              GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>

          <button
            type="button"
            className="min-h-11 min-w-11 font-mono text-[0.8125rem] tracking-[0.14em] uppercase md:hidden"
            aria-expanded={open}
            aria-controls="site-index"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Index"}
          </button>
        </div>

        {/* Reading progress, in the one red. */}
        <span
          ref={barRef}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-[2px] origin-left scale-x-0 bg-accent"
        />

        <nav
          id="site-index"
          aria-label="Page"
          hidden={!open}
          className="menu-drop border-t border-line px-5 py-6 sm:px-8 md:hidden"
        >
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li
                key={item.href}
                className="menu-item border-b border-line"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <a
                  href={item.href}
                  className={`flex items-baseline justify-between py-3 font-display text-4xl leading-none tracking-[-0.03em] ${
                    item.href === activeHref ? "text-accent" : ""
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <span className="font-mono text-[0.75rem] tracking-[0.14em] text-mute">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={profile.github}
                className="link font-mono text-[0.8125rem] tracking-[0.14em] uppercase"
                target="_blank"
                rel="me noreferrer"
                onClick={() => setOpen(false)}
              >
                GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <a
        href="#top"
        aria-label="Back to top"
        tabIndex={scrolled ? 0 : -1}
        aria-hidden={!scrolled}
        className={`fixed right-5 bottom-5 z-40 grid size-12 place-items-center border border-ink bg-paper font-mono text-lg shadow-[3px_3px_0_var(--ink)] motion-safe:transition-[opacity,transform,box-shadow] motion-safe:duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-ink hover:shadow-[4px_5px_0_var(--ink)] sm:right-8 sm:bottom-8 ${
          scrolled
            ? "opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        ↑
      </a>
    </>
  );
}
