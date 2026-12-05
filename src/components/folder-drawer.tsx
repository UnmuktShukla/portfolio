"use client";

import {
  Fragment,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export type FolderTone = "cream" | "rose" | "kraft";

const toneClass: Record<FolderTone, string> = {
  cream: "bg-raised",
  rose: "bg-rose",
  kraft: "bg-kraft",
};

const STEP = 18; // how much higher each folder further back sits, px
const TAB_H = 44; // tab height, px

/**
 * A stack of folders with index tabs. The open folder sits in front; the
 * others peek out above it, each a little higher, with their tabs staggered
 * across the top. Pulling a tab brings that folder to the front.
 */
export function FolderDrawer({
  folders,
  children,
}: {
  folders: readonly { id: string; tab: string; tone: FolderTone }[];
  children: readonly ReactNode[];
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = folders.length;
  const lift = (n - 1) * STEP + TAB_H;
  const depth = (i: number) => (i - active + n) % n;

  const onKeyDown = (event: KeyboardEvent, i: number) => {
    const next =
      event.key === "ArrowRight"
        ? (i + 1) % n
        : event.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="relative" style={{ paddingTop: lift }}>
      {/* No z-index here, so tabs and folders share one stacking order. */}
      <div
        role="tablist"
        aria-label="Design files"
        className="pointer-events-none absolute inset-0"
      >
        {folders.map((folder, i) => {
          const d = depth(i);
          const top = lift - d * STEP;
          const front = d === 0;
          return (
            <Fragment key={folder.id}>
              {front ? null : (
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 h-16 rounded-t-md border border-ink motion-safe:transition-[top] motion-safe:duration-300 ${toneClass[folder.tone]}`}
                  style={{ top, zIndex: n - d }}
                />
              )}
              <button
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${folder.id}`}
                aria-selected={front}
                aria-controls={`file-${folder.id}`}
                tabIndex={front ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(event) => onKeyDown(event, i)}
                className={`group pointer-events-auto absolute flex items-center justify-center gap-2 rounded-t-[10px] border-x border-t border-ink px-1.5 font-mono text-[0.6875rem] tracking-[0.04em] uppercase sm:px-3 sm:text-[0.75rem] sm:tracking-[0.16em] motion-safe:transition-[top,color] motion-safe:duration-300 ${toneClass[folder.tone]} ${
                  front ? "text-ink" : "text-soft hover:text-accent"
                }`}
                style={{
                  top: top - TAB_H,
                  height: front ? TAB_H + 1 : TAB_H,
                  left: `${2 + i * (96 / n)}%`,
                  width: `${96 / n - 2}%`,
                  zIndex: front ? n + 1 : n - d,
                }}
              >
                <span
                  aria-hidden="true"
                  className={`hidden size-1.5 shrink-0 bg-accent sm:inline-block transition-transform duration-300 ${
                    front ? "scale-100" : "scale-0 group-hover:scale-100"
                  }`}
                />
                <span className="truncate">{folder.tab}</span>
              </button>
            </Fragment>
          );
        })}
      </div>

      <div
        className={`dot-paper relative rounded-b-md border border-ink p-5 sm:p-8 lg:p-10 ${toneClass[folders[active].tone]}`}
        style={{ zIndex: n }}
      >
        {folders.map((folder, i) => (
          <div
            key={folder.id}
            role="tabpanel"
            id={`file-${folder.id}`}
            aria-labelledby={`tab-${folder.id}`}
            hidden={i !== active}
            className="file-in"
          >
            {children[i]}
          </div>
        ))}
      </div>
    </div>
  );
}
