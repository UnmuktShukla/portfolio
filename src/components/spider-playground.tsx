"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { spiderStates } from "@/lib/content";

type Mode = "Idle" | "Hang" | "Fall" | "Drag";

const SIZE = 72; // rendered spider, px
const HALF = SIZE / 2;
const GRAVITY = 2600; // px / s²
const HANG_Y = 58; // where a hanging spider rests
const LOOK_AROUND_AFTER = 5; // seconds of a still pointer

type Sim = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  anchor: number;
  mode: Mode;
  t: number;
  still: number;
  lookX: number;
  lookY: number;
  grabDX: number;
  grabDY: number;
  lastPX: number;
  lastPY: number;
  lastPT: number;
};

export function SpiderPlayground() {
  const boxRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLButtonElement>(null);
  const threadRef = useRef<SVGLineElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const size = useRef({ w: 600, h: 300 });
  const sim = useRef<Sim>({
    x: 300,
    y: HANG_Y,
    vx: 0,
    vy: 0,
    anchor: 300,
    mode: "Hang",
    t: 0,
    still: 0,
    lookX: 300,
    lookY: 200,
    grabDX: 0,
    grabDY: 0,
    lastPX: 0,
    lastPY: 0,
    lastPT: 0,
  });
  const [mode, setModeState] = useState<Mode>("Hang");

  const setMode = useCallback((next: Mode) => {
    if (sim.current.mode === next) return;
    sim.current.mode = next;
    sim.current.t = 0;
    setModeState(next);
  }, []);

  // Measure the box, and start the spider hanging from its middle.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const { width, height } = box.getBoundingClientRect();
      size.current = { w: width, h: height };
      const s = sim.current;
      s.x = Math.min(Math.max(s.x, HALF), width - HALF);
      s.y = Math.min(s.y, height - HALF);
    };
    const first = box.getBoundingClientRect();
    sim.current.x = sim.current.anchor = first.width * 0.62;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // The loop: physics, then paint straight to the DOM.
  useEffect(() => {
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const s = sim.current;
      const { w, h } = size.current;
      const floor = h - HALF + 6;
      s.t += dt;
      s.still += dt;

      if (s.mode === "Hang") {
        // Ease up to the ceiling, then a slow swing on the thread.
        const swing = Math.sin(s.t * 1.7) * 7 * Math.min(1, s.t);
        s.x += (s.anchor + swing - s.x) * Math.min(1, dt * 6);
        s.y += (HANG_Y + Math.sin(s.t * 2.3) * 2 - s.y) * Math.min(1, dt * 8);
      } else if (s.mode === "Fall") {
        s.vy += GRAVITY * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 1 - dt * 0.8;
        if (s.x < HALF || s.x > w - HALF) {
          s.x = Math.min(Math.max(s.x, HALF), w - HALF);
          s.vx *= -0.5;
        }
        if (s.y < HALF) {
          s.y = HALF;
          s.vy = Math.abs(s.vy) * 0.3;
        }
        if (s.y >= floor) {
          s.y = floor;
          if (Math.abs(s.vy) < 160) {
            s.vy = 0;
            s.vx = 0;
            setMode("Idle");
          } else {
            s.vy *= -0.32;
            s.vx *= 0.6;
          }
        }
      }

      // Where the eyes point: the pointer, or a wander after five still seconds.
      let tx = s.lookX - s.x;
      let ty = s.lookY - s.y;
      if (s.mode === "Idle" && s.still > LOOK_AROUND_AFTER) {
        tx = Math.sin(s.t * 0.9) * 40;
        ty = Math.cos(s.t * 0.6) * 12 - 10;
      }
      const len = Math.hypot(tx, ty) || 1;
      const reach = Math.min(1, len / 60) * 1.8;

      const body = bodyRef.current;
      if (body) {
        const tilt =
          s.mode === "Fall"
            ? Math.max(-25, Math.min(25, s.vx * 0.03))
            : s.mode === "Hang"
              ? (s.x - s.anchor) * -0.8
              : 0;
        body.style.transform = `translate3d(${s.x - HALF}px, ${s.y - HALF}px, 0) rotate(${tilt}deg)`;
      }
      const thread = threadRef.current;
      if (thread) {
        thread.setAttribute("x1", String(s.anchor));
        thread.setAttribute("x2", String(s.x));
        thread.setAttribute("y2", String(s.y - HALF + 14));
        thread.style.opacity = s.mode === "Hang" ? "1" : "0";
      }
      pupilsRef.current?.setAttribute(
        "transform",
        `translate(${((tx / len) * reach).toFixed(2)} ${((ty / len) * reach).toFixed(2)})`,
      );

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [setMode]);

  // The eyes follow the pointer anywhere on the page.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const box = boxRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const s = sim.current;
      s.lookX = event.clientX - rect.left;
      s.lookY = event.clientY - rect.top;
      s.still = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const local = (event: React.PointerEvent) => {
    const rect = boxRef.current!.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const p = local(event);
    const s = sim.current;
    s.grabDX = s.x - p.x;
    s.grabDY = s.y - p.y;
    s.lastPX = p.x;
    s.lastPY = p.y;
    s.lastPT = performance.now();
    s.vx = 0;
    s.vy = 0;
    setMode("Drag");
  };

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const s = sim.current;
    if (s.mode !== "Drag") return;
    const p = local(event);
    const { w, h } = size.current;
    const now = performance.now();
    const dt = Math.max((now - s.lastPT) / 1000, 1 / 240);
    s.vx = s.vx * 0.5 + ((p.x - s.lastPX) / dt) * 0.5;
    s.vy = s.vy * 0.5 + ((p.y - s.lastPY) / dt) * 0.5;
    s.lastPX = p.x;
    s.lastPY = p.y;
    s.lastPT = now;
    s.x = Math.min(Math.max(p.x + s.grabDX, HALF), w - HALF);
    s.y = Math.min(Math.max(p.y + s.grabDY, HALF), h - HALF + 6);
  };

  const release = () => {
    const s = sim.current;
    if (s.mode !== "Drag") return;
    if (s.y < size.current.h * 0.3) {
      s.anchor = s.x;
      setMode("Hang");
    } else {
      s.vx = Math.max(-1400, Math.min(1400, s.vx));
      s.vy = Math.max(-1400, Math.min(1400, s.vy));
      setMode("Fall");
    }
  };

  // Keyboard and plain clicks: toggle between hanging and dropping.
  const toggle = () => {
    const s = sim.current;
    if (s.mode === "Hang") {
      s.vx = 0;
      s.vy = 0;
      setMode("Fall");
    } else {
      s.anchor = s.x;
      setMode("Hang");
    }
  };

  const legs = [-1, 1].flatMap((side) =>
    [0, 1, 2, 3].map((i) => {
      const y0 = -4 + i * 4;
      const kneeX = side * (15 + (i === 0 || i === 3 ? 2 : 4));
      const kneeY = y0 - 8 + i * 1.5;
      const tipX = side * (22 + (i === 1 || i === 2 ? 3 : 0));
      const tipY = y0 + 6 + i * 3;
      return {
        key: `${side}-${i}`,
        side,
        i,
        d: `M${side * 5} ${y0} L${kneeX} ${kneeY} L${tipX} ${tipY}`,
      };
    }),
  );

  const scrambling = mode === "Fall" || mode === "Drag";

  return (
    <div className="mt-8">
      <div
        ref={boxRef}
        className="relative h-72 touch-pan-y overflow-hidden border border-ink bg-raised select-none sm:h-80"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          backgroundPosition: "-1px -1px",
        }}
      >
        <p className="pointer-events-none absolute top-3 left-4 font-mono text-[0.75rem] tracking-[0.14em] text-mute uppercase">
          Try it · drag the spider
        </p>
        <p
          className="pointer-events-none absolute top-3 right-4 font-mono text-[0.75rem] tracking-[0.14em] text-accent uppercase"
          aria-live="polite"
        >
          {mode}
        </p>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[30%] border-t border-dashed border-accent/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[30%] right-4 mt-1 font-mono text-[0.6875rem] tracking-[0.14em] text-mute uppercase"
        >
          Let go above this line to hang
        </span>

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <line
            ref={threadRef}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
            stroke="var(--ink)"
            strokeWidth="1"
            style={{ transition: "opacity 150ms" }}
          />
        </svg>

        <button
          ref={bodyRef}
          type="button"
          aria-label={`Spider, now ${mode.toLowerCase()}. Press to ${
            mode === "Hang" ? "let it drop" : "hang it from the ceiling"
          }.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              toggle();
            }
          }}
          className={`absolute top-0 left-0 cursor-grab touch-none active:cursor-grabbing ${
            scrambling ? "spider-scramble" : ""
          }`}
          style={{ width: SIZE, height: SIZE, willChange: "transform" }}
        >
          <svg
            viewBox="-30 -30 60 60"
            width={SIZE}
            height={SIZE}
            aria-hidden="true"
          >
            <g
              stroke="var(--ink)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {legs.map((leg) => (
                <path
                  key={leg.key}
                  d={leg.d}
                  className="spider-leg"
                  style={{
                    transformOrigin: `${leg.side * 5}px ${-4 + leg.i * 4}px`,
                    animationDelay: `${(leg.i % 2) * 90 + (leg.side > 0 ? 45 : 0)}ms`,
                  }}
                />
              ))}
            </g>
            <ellipse cx="0" cy="7" rx="10.5" ry="12" fill="var(--ink)" />
            <path d="M0 2 L3 7 L0 12 L-3 7 Z" fill="var(--accent)" />
            <circle cx="0" cy="-9" r="8" fill="var(--ink)" />
            <circle cx="-3.4" cy="-10" r="3" fill="var(--paper)" />
            <circle cx="3.4" cy="-10" r="3" fill="var(--paper)" />
            <g ref={pupilsRef}>
              <circle cx="-3.4" cy="-10" r="1.4" fill="var(--ink)" />
              <circle cx="3.4" cy="-10" r="1.4" fill="var(--ink)" />
            </g>
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-px border-x border-b border-ink bg-line sm:grid-cols-2 lg:grid-cols-4">
        {spiderStates.map((state) => {
          const on = state.title === mode;
          return (
            <div
              key={state.title}
              className={`relative px-4 py-4 motion-safe:transition-colors motion-safe:duration-300 ${
                on ? "bg-raised" : "bg-paper"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-accent motion-safe:transition-transform motion-safe:duration-300 ${
                  on ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <p
                className={`font-display text-xl tracking-[-0.03em] transition-colors duration-300 ${
                  on ? "text-accent" : ""
                }`}
              >
                {state.title}
              </p>
              <p className="mt-2 text-[0.98rem] leading-snug text-soft">
                {state.body}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
