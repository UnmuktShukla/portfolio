"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const FPS = 6; // the pace the scans were sequenced at

function pad(n: number) {
  return String(n).padStart(3, "0");
}

/**
 * Plays a numbered run of frames (`${base}001.jpg` …) on a canvas, like
 * flicking through a stack of prints. The frames only load once the book is
 * near the viewport; until then the poster stands in. Drag across the frame,
 * or use the slider, to move through it by hand.
 */
export function Flipbook({
  base,
  count,
  poster,
  posterFrame,
  label,
}: {
  base: string;
  count: number;
  poster: StaticImageData;
  /** Which frame (1-based) the poster shows, so the canvas takes over seamlessly. */
  posterFrame: number;
  label: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frames = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(posterFrame - 1);
  const readyRef = useRef(false);
  const inView = useRef(false);
  const heldByUser = useRef(false);
  const drag = useRef<{ x: number; from: number } | null>(null);

  const [frame, setFrame] = useState(posterFrame - 1);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  const draw = useCallback((i: number) => {
    const img = frames.current[i];
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !img || !img.complete || img.naturalWidth === 0) return;
    ctx.drawImage(img, 0, 0, ctx.canvas.width, ctx.canvas.height);
  }, []);

  const show = useCallback(
    (i: number) => {
      const next = ((i % count) + count) % count;
      frameRef.current = next;
      setFrame(next);
      draw(next);
    },
    [count, draw],
  );

  const autoplay = useCallback(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (readyRef.current && inView.current && !heldByUser.current && !reduced) {
      setPlaying(true);
    }
  }, []);

  // Load the frames when the book comes near; play only while it is in view.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      let done = 0;
      frames.current = Array.from({ length: count }, (_, i) => {
        const img = new window.Image();
        img.decoding = "async";
        img.onload = img.onerror = () => {
          done += 1;
          setLoaded(done);
          if (done === count) {
            readyRef.current = true;
            setReady(true);
            draw(frameRef.current);
            autoplay();
          }
        };
        img.src = `${base}${pad(i + 1)}.jpg`;
        return img;
      });
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) load();
      },
      { rootMargin: "600px 0px" },
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting) autoplay();
        else setPlaying(false);
      },
      { threshold: 0.4 },
    );
    near.observe(box);
    seen.observe(box);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, [autoplay, base, count, draw]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const step = 1000 / FPS;
    const tick = (now: number) => {
      acc += now - last;
      last = now;
      if (acc >= step) {
        acc %= step;
        show(frameRef.current + 1);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, show]);

  const hold = () => {
    heldByUser.current = true;
    setPlaying(false);
  };

  return (
    <div className="mt-8">
      <div
        ref={boxRef}
        className="relative aspect-video touch-pan-y overflow-hidden border border-ink bg-ink select-none"
        onPointerDown={(event) => {
          if (!readyRef.current) return;
          hold();
          drag.current = { x: event.clientX, from: frameRef.current };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const width = event.currentTarget.clientWidth || 1;
          const moved = ((event.clientX - drag.current.x) / width) * count;
          show(drag.current.from + Math.round(moved));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <Image
          src={poster}
          alt={label}
          placeholder="blur"
          fill
          sizes="(min-width: 1440px) 1000px, (min-width: 1024px) 70vw, 100vw"
          className="object-cover"
        />
        <canvas
          ref={canvasRef}
          width={960}
          height={540}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full ${
            ready ? "cursor-ew-resize opacity-100" : "opacity-0"
          }`}
        />
        <p className="pointer-events-none absolute top-3 left-3 bg-paper px-2 py-0.5 font-mono text-[0.6875rem] tracking-[0.14em] text-mute uppercase">
          {ready ? "Drag to scrub" : `Loading frames ${loaded}/${count}`}
        </p>
        <p
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 bg-paper px-2 py-0.5 font-mono text-[0.6875rem] tracking-[0.14em] text-accent uppercase"
        >
          Frame {pad(frame + 1)} / {pad(count)}
        </p>
      </div>

      <div className="grid grid-cols-[auto_1fr] items-center gap-4 border-x border-b border-ink bg-raised px-4 py-3">
        <button
          type="button"
          disabled={!ready}
          onClick={() => {
            if (playing) {
              hold();
            } else {
              heldByUser.current = false;
              setPlaying(true);
            }
          }}
          className="flex w-[5.5rem] items-center gap-2 font-mono text-[0.75rem] tracking-[0.14em] uppercase transition-colors duration-150 hover:text-accent disabled:text-mute"
        >
          <span
            aria-hidden="true"
            className={`inline-block size-2 bg-accent ${playing ? "" : "[clip-path:polygon(0_0,100%_50%,0_100%)]"}`}
          />
          {playing ? "Pause" : "Play"}
        </button>
        <input
          type="range"
          min={0}
          max={count - 1}
          value={frame}
          disabled={!ready}
          aria-label="Frame"
          aria-valuetext={`Frame ${frame + 1} of ${count}`}
          onChange={(event) => {
            hold();
            show(Number(event.target.value));
          }}
          className="w-full accent-accent disabled:opacity-50"
        />
      </div>
    </div>
  );
}
