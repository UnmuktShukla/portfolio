import type { CSSProperties } from "react";
import { record } from "@/lib/content";
import { SectionHeading } from "@/components/marks";

type Item = (typeof record)[number];

/** Consecutive roles at the same organisation become one group. */
function groupByOrg(items: readonly Item[]) {
  const groups: Item[][] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last[0].org === item.org) last.push(item);
    else groups.push([item]);
  }
  return groups;
}

/** "2026 — now" + "2025 — 26" → "2025 — now" */
function span(items: Item[]) {
  const end = items[0].years.split("—")[1]?.trim() ?? items[0].years;
  const start = items[items.length - 1].years.split("—")[0].trim();
  return `${start} — ${end}`;
}

const rowClass =
  "group relative grid grid-cols-1 gap-3 border-t border-ink py-7 motion-safe:transition-colors motion-safe:duration-300 hover:bg-raised lg:grid-cols-12 lg:gap-8 lg:py-8";
const yearsClass =
  "font-mono text-[0.8125rem] tracking-[0.14em] text-mute uppercase motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-3 lg:col-span-3 lg:pt-2";

function HoverBar() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-0 bottom-0 left-0 w-[3px] origin-top scale-y-0 bg-accent motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-y-100"
    />
  );
}

function Single({ item }: { item: Item }) {
  return (
    <>
      <HoverBar />
      <p className={yearsClass}>{item.years}</p>
      <div className="lg:col-span-4">
        <h3 className="font-display text-[1.85rem] leading-[1.05] tracking-[-0.03em]">
          {item.role}
        </h3>
        <p className="mt-2 text-soft">{item.org}</p>
      </div>
      <p className="text-soft lg:col-span-5">{item.detail}</p>
    </>
  );
}

function Tree({ items }: { items: Item[] }) {
  return (
    <>
      <HoverBar />
      <div className={yearsClass}>
        <p>{span(items)}</p>
        <p className="mt-2 tracking-[0.1em] normal-case">
          {items.length} roles
        </p>
      </div>
      <div className="lg:col-span-9">
        <h3 className="font-display text-[1.85rem] leading-[1.05] tracking-[-0.03em]">
          {items[0].org}
        </h3>

        <ul className="relative mt-6">
          {items.map((item, i) => {
            const current = i === 0 && /now/i.test(item.years);
            const last = i === items.length - 1;
            return (
              <li key={item.role} className="relative pb-7 pl-10 last:pb-0">
                {/* The trunk beside this branch. It starts at the company
                    name and stops at the last role. */}
                <span
                  aria-hidden="true"
                  data-trunk
                  style={{ "--d": `${200 + i * 250}ms` } as CSSProperties}
                  className={`absolute left-[5px] w-px bg-ink ${
                    i === 0 ? "-top-4" : "top-0"
                  } ${last ? (i === 0 ? "h-[2.05rem]" : "h-[1.05rem]") : "bottom-0"}`}
                />
                {/* The branch out to the role. */}
                <span
                  aria-hidden="true"
                  className="absolute top-[1.05rem] left-[5px] h-px w-6 bg-ink"
                />
                {/* The node. The current role is red, and pulses. */}
                <span
                  aria-hidden="true"
                  className={`absolute top-[calc(1.05rem-5px)] left-[29px] size-[11px] border ${
                    current ? "border-accent bg-accent" : "border-ink bg-paper"
                  }`}
                >
                  {current ? (
                    <span className="absolute -inset-[3px] border border-accent motion-safe:animate-ping" />
                  ) : null}
                </span>

                <div className="pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <p
                      className={`font-display text-2xl leading-tight tracking-[-0.03em] ${
                        current ? "text-accent" : ""
                      }`}
                    >
                      {item.role}
                    </p>
                    <p className="font-mono text-[0.75rem] tracking-[0.14em] text-mute uppercase">
                      {item.years}
                    </p>
                  </div>
                  <p className="mt-2 max-w-2xl text-soft">{item.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export function Record() {
  const groups = groupByOrg(record);

  return (
    <section
      id="record"
      aria-labelledby="record-title"
      className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <SectionHeading
        id="record-title"
        index="Background"
        title="Experience"
        lede="Work, internships and education, most recent first."
      />
      <ol className="mt-12">
        {groups.map((group, i) => (
          <li
            key={`${group[0].org}-${group[0].years}`}
            data-reveal
            style={{ "--d": `${i * 60}ms` } as CSSProperties}
            className={rowClass}
          >
            {group.length > 1 ? (
              <Tree items={group} />
            ) : (
              <Single item={group[0]} />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
