"use client";

import { useEffect, useRef, useState } from "react";
import { focusAreas as figure } from "@/lib/content";

const STEP_MS = 2600;

export function FocusFigure() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);

    const el = ref.current;
    if (!el) return () => query.removeEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(el);
    return () => {
      query.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  const playing = visible && !held && !pinned && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(
      () => setActive((n) => (n + 1) % figure.length),
      STEP_MS,
    );
    return () => window.clearTimeout(id);
  }, [playing, active]);

  return (
    <figure
      ref={ref}
      className="border border-ink border-l-[3px] border-l-accent lg:col-span-7 lg:row-start-3"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
    >
      <figcaption className="flex items-center justify-between gap-4 border-b border-ink px-4 py-2 font-mono text-[0.75rem] tracking-[0.14em] uppercase">
        <span>What I work on</span>
        <span className="flex items-center gap-3">
          <span className="text-mute" aria-hidden="true">
            {figure[active].n}/0{figure.length}
          </span>
          {reduced ? null : (
            <button
              type="button"
              onClick={() => setPinned((value) => !value)}
              className="-my-1 min-h-8 border border-line px-2 tracking-[0.14em] uppercase transition-colors duration-150 hover:border-ink"
              aria-label={pinned ? "Play the slideshow" : "Pause the slideshow"}
            >
              {pinned ? "Play" : "Pause"}
            </button>
          )}
        </span>
      </figcaption>

      {/* Four segments that fill in turn, one per area. */}
      <div className="grid grid-cols-4 gap-px bg-line" aria-hidden="true">
        {figure.map((step, i) => (
          <span key={step.n} className="relative block h-[3px] bg-paper">
            <span
              key={i === active ? `on-${active}-${playing}` : "off"}
              className={`absolute inset-y-0 left-0 bg-accent ${
                i < active
                  ? "w-full"
                  : i === active
                    ? playing
                      ? "juno-fill"
                      : "w-full"
                    : "w-0"
              }`}
              style={{ animationDuration: `${STEP_MS}ms` }}
            />
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
        {figure.map((step, i) => {
          const on = i === active;
          return (
            <button
              key={step.n}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setActive(i);
                setPinned(true);
              }}
              className={`group relative px-4 py-4 text-left motion-safe:transition-colors motion-safe:duration-300 ${
                on ? "bg-raised" : "bg-paper hover:bg-raised"
              }`}
            >
              <span
                className={`block font-mono text-[0.75rem] tracking-[0.14em] transition-colors duration-300 ${
                  on ? "text-accent" : "text-mute"
                }`}
              >
                {step.n}
                <span
                  aria-hidden="true"
                  className={`ml-2 inline-block motion-safe:transition-[opacity,transform] motion-safe:duration-300 ${
                    on
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-1 opacity-0"
                  }`}
                >
                  →
                </span>
              </span>
              <span className="mt-2 block font-display text-2xl leading-none tracking-[-0.03em]">
                {step.title}
              </span>
              <span className="mt-2 block text-pretty text-[0.98rem] leading-snug text-soft">
                {step.body}
              </span>
            </button>
          );
        })}
      </div>

      <a
        href={figure[active].href}
        className="group flex items-baseline justify-between gap-4 border-t border-ink px-4 py-3 font-mono text-[0.75rem] tracking-[0.14em] uppercase transition-colors duration-150 hover:bg-ink hover:text-paper"
      >
        <span>
          <span className="text-mute group-hover:text-paper">Example · </span>
          {figure[active].example}
        </span>
        <span
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-1"
        >
          →
        </span>
      </a>
    </figure>
  );
}
