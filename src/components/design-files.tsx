import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { designFiles } from "@/lib/content";
import { Flipbook } from "@/components/flipbook";
import { FolderDrawer } from "@/components/folder-drawer";
import { Tags } from "@/components/marks";
import cutFrames from "@/assets/design/cut-frames.jpg";
import poster from "@/assets/design/frame-040.jpg";
import printSheet from "@/assets/design/print-sheet.jpg";
import workbench from "@/assets/design/workbench.jpg";

type DesignFile = (typeof designFiles)[number];

const label = "font-mono text-[0.75rem] tracking-[0.16em] text-mute uppercase";

/** A round rubber stamp, pressed onto the drawer a little crooked. */
function Stamp() {
  const ring = "DESIGN FILES · BY HAND · EST 2023 · ";
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="pointer-events-none absolute -right-3 -bottom-8 z-20 hidden size-28 -rotate-12 text-accent opacity-90 sm:block lg:-right-6"
    >
      <defs>
        <path
          id="stamp-ring"
          d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"
        />
      </defs>
      <circle
        cx="60"
        cy="60"
        r="57"
        fill="var(--paper)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="60"
        cy="60"
        r="33"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <text
        fill="currentColor"
        fontFamily="var(--font-ibm), ui-monospace, monospace"
        fontSize="9.5"
        letterSpacing="1.6"
      >
        <textPath href="#stamp-ring">{ring}</textPath>
      </text>
      <text
        x="60"
        y="57"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-fraunces), serif"
        fontSize="18"
        fontStyle="italic"
      >
        U.S.
      </text>
      <rect x="56" y="64" width="8" height="8" fill="currentColor" />
    </svg>
  );
}

function Plate({
  n,
  src,
  alt,
  caption,
  className,
}: {
  n: string;
  src: StaticImageData;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="border border-ink bg-paper p-1.5">
        <Image
          src={src}
          alt={alt}
          placeholder="blur"
          sizes="(min-width: 1024px) 30vw, 100vw"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-2 font-mono text-[0.6875rem] leading-relaxed tracking-[0.12em] text-mute uppercase">
        <span className="text-accent">Fig. {n}</span> · {caption}
      </figcaption>
    </figure>
  );
}

/** What is written on every folder: title, stat, spec rows and tags. */
function FileCard({
  file,
  children,
}: {
  file: DesignFile;
  children?: ReactNode;
}) {
  return (
    <article>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className={label}>
            <span className="text-accent">{file.kind}</span> · {file.when}
          </p>
          <h3 className="mt-3 font-display text-[clamp(2.8rem,6.5vw,5.75rem)] leading-[0.88] font-semibold tracking-[-0.04em] [text-shadow:3px_3px_0_var(--accent)]">
            {file.title}
          </h3>
          <p className="mt-5 max-w-xl font-display text-2xl leading-snug tracking-[-0.02em]">
            {file.tagline}
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className={label}>{file.stat.label}</p>
          <p className="mt-1 font-mono text-[2rem] leading-none tracking-[0.02em]">
            {file.stat.value}
          </p>
        </div>
      </div>

      <dl className="mt-8 max-w-2xl border-t border-ink">
        {file.specs.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-1 border-b border-line py-3 sm:grid-cols-[8rem_1fr] sm:gap-4"
          >
            <dt className="font-mono text-[0.75rem] tracking-[0.14em] text-mute uppercase sm:pt-1">
              {row.label}
            </dt>
            <dd className="font-mono text-[0.95rem] text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>

      {children}

      <p className={`mt-10 ${label}`}>Made with</p>
      <Tags items={file.tags} />
    </article>
  );
}

function StopMotion({
  file,
}: {
  file: Extract<DesignFile, { id: "stop-motion" }>;
}) {
  return (
    <FileCard file={file}>
      <Flipbook
        base="/design/frames/"
        count={74}
        poster={poster}
        posterFrame={40}
        label="Frame 40 of the stop-motion: a paper cut-out of Spider-Man, seen from behind, set into a printed photo of a road."
      />

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {file.steps.map((step, i) => (
          <div
            key={step.label}
            style={{ "--d": `${i * 90}ms` } as CSSProperties}
            className="border-t border-ink pt-4 motion-safe:transition-[border-color] motion-safe:duration-300 hover:border-accent"
          >
            <p className={label}>
              <span className="text-accent">{`0${i + 1}`}</span> {step.label}
            </p>
            <p className="mt-3 text-soft">{step.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-12">
        <Plate
          n="1"
          src={cutFrames}
          alt="Printed frames and paper cut-outs spread across a green cutting mat."
          caption="Cut frames on the mat"
          className="sm:col-span-2 lg:col-span-5"
        />
        <Plate
          n="2"
          src={workbench}
          alt="Printed frames on the desk under a warm orange lamp."
          caption="The workbench"
          className="lg:col-span-3"
        />
        <Plate
          n="3"
          src={printSheet}
          alt="A scanned A4 sheet holding six printed frames."
          caption="A scanned sheet, six frames to a page"
          className="lg:col-span-4"
        />
      </div>

      <p className="mt-6 font-mono text-[0.75rem] tracking-[0.08em] text-mute uppercase">
        {file.credit}
      </p>
    </FileCard>
  );
}

/** The design side's contents. It lives in the side drawer, not on the page. */
export function DesignFiles() {
  return (
    <div className="relative">
      <FolderDrawer folders={designFiles}>
        {designFiles.map((file) =>
          file.id === "stop-motion" ? (
            <StopMotion key={file.id} file={file} />
          ) : (
            <FileCard key={file.id} file={file} />
          ),
        )}
      </FolderDrawer>
      <Stamp />
    </div>
  );
}
