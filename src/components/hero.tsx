import type { CSSProperties } from "react";
import { heroIndex, profile } from "@/lib/content";
import { FocusFigure } from "@/components/focus-figure";

function Letters({ word, from }: { word: string; from: number }) {
  return (
    <span className="name-line" aria-hidden="true">
      {[...word].map((ch, i) => (
        <span
          key={i}
          className="name-ch"
          style={{ "--i": from + i } as CSSProperties}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-[1440px] flex-col px-5 pt-8 pb-6 sm:px-8 lg:px-12 lg:pt-12"
    >
      <div className="grid flex-1 grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
        <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-ink pb-3 font-mono text-[0.8125rem] tracking-[0.16em] text-mute uppercase lg:col-span-12">
          <span>{profile.title}</span>
          <span>{profile.location}</span>
          <span>Portfolio · 2026</span>
        </p>

        <h1
          aria-label={profile.name}
          className="font-display text-[clamp(3.4rem,17vw,8.6rem)] leading-[0.8] font-medium tracking-[-0.045em] lg:col-span-8 lg:row-start-2"
        >
          <Letters word="Unmukt" from={0} />
          <span className="mt-1 block lg:mt-2 lg:pl-[12%]">
            <Letters word="Shukla" from={6} />
          </span>
        </h1>

        <div
          data-reveal
          style={{ "--d": "450ms" } as CSSProperties}
          className="max-w-sm lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:max-w-none lg:pt-3"
        >
          <p className="font-display text-[1.65rem] leading-[1.15] font-medium tracking-[-0.02em] text-pretty">
            Software engineer building AI tools, backend systems and web
            interfaces.
          </p>
          <p className="mt-4 text-lg leading-snug text-soft">
            I work across the stack, from LLM agents and APIs to the screens
            people use. I like taking an idea from a working demo to something
            reliable in production.
          </p>
        </div>

        <FocusFigure />

        <div
          data-reveal
          style={{ "--d": "650ms" } as CSSProperties}
          className="flex flex-col justify-end lg:col-span-4 lg:col-start-9 lg:row-start-3"
        >
          <p className="font-mono text-[0.8125rem] tracking-[0.16em] text-mute uppercase">
            Currently
          </p>
          <p className="mt-2 font-display text-[1.75rem] leading-[1.05] tracking-[-0.03em]">
            {profile.role}
          </p>
          <p className="mt-3 max-w-xs text-soft">
            Building AI features and backend services for a healthcare product.
          </p>
          <a
            href="#work"
            className="group mt-6 inline-flex w-fit items-center gap-3 border border-ink px-5 py-3 font-mono text-[0.8125rem] tracking-[0.14em] uppercase shadow-[3px_3px_0_var(--ink)] motion-safe:transition-[transform,box-shadow,background-color,color] motion-safe:duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-paper hover:shadow-[5px_6px_0_var(--accent)] active:translate-y-0 active:shadow-none"
          >
            View projects
            <span
              aria-hidden="true"
              className="inline-block motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
          <a
            href="#contact"
            className="link mt-4 w-fit font-mono text-[0.8125rem] tracking-[0.14em] uppercase"
          >
            Get in touch
          </a>
        </div>
      </div>

      <nav
        aria-label="Contents"
        className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink pt-5 sm:grid-cols-4"
      >
        {heroIndex.map((item) => (
          <a key={item.href} href={item.href} className="group block">
            <span className="font-mono text-[0.75rem] tracking-[0.16em] text-accent">
              {item.n}
            </span>
            <span className="mt-1 flex items-baseline gap-2 font-display text-[1.7rem] leading-none tracking-[-0.03em] transition-colors duration-150 group-hover:text-accent">
              {item.label}
              <span
                aria-hidden="true"
                className="text-xl opacity-0 motion-safe:-translate-x-1 motion-safe:transition-[opacity,transform] motion-safe:duration-200 group-hover:translate-x-0 group-hover:opacity-100"
              >
                →
              </span>
            </span>
            <span
              aria-hidden="true"
              className="mt-3 block h-px origin-left scale-x-0 bg-accent motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-x-100"
            />
          </a>
        ))}
      </nav>
    </section>
  );
}
