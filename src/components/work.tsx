import type { ReactNode } from "react";
import { clinicSpec } from "@/lib/content";
import { Meta, OutLink, Rule, SectionHeading } from "@/components/marks";
import { SpiderPlayground } from "@/components/spider-playground";

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
      {items.map((item) => (
        <li
          key={item}
          className="border border-line px-2.5 py-1 font-mono text-[0.75rem] tracking-[0.08em] text-soft transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Entry({
  id,
  n,
  kind,
  where,
  when,
  children,
}: {
  id: string;
  n: string;
  kind: string;
  where?: string;
  when: string;
  children: ReactNode;
}) {
  return (
    <article id={id} className="group/entry mt-20 scroll-mt-24">
      <Rule />
      <div className="grid grid-cols-1 gap-6 pt-8 lg:grid-cols-12 lg:gap-8">
        <Meta>
          <p>{n}</p>
          <p className="mt-3 w-fit bg-ink px-2 py-0.5 text-[0.6875rem] text-paper">
            {kind}
          </p>
          <p className="mt-3 normal-case tracking-normal text-soft">
            {where ? (
              <>
                {where}
                <br />
              </>
            ) : null}
            {when}
          </p>
        </Meta>
        {children}
      </div>
    </article>
  );
}

const label = "font-mono text-[0.75rem] tracking-[0.16em] text-mute uppercase";
const column =
  "border-t border-ink pt-4 motion-safe:transition-[border-color] motion-safe:duration-300 hover:border-accent";

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <SectionHeading
        id="work-title"
        index="Selected"
        title="Projects"
        lede="Production systems, client work and personal projects, across AI, backend, web and desktop."
      />

      <Entry
        id="juno"
        n="01"
        kind="Production"
        where="Neurality Health"
        when="2025 — now"
      >
        <div data-reveal className="lg:col-span-9">
          <h3 className="font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.86] font-medium tracking-[-0.04em]">
            Juno
          </h3>
          <p className="mt-5 max-w-2xl font-display text-2xl leading-snug tracking-[-0.02em]">
            An AI assistant that helps engineers find and fix production bugs.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className={column}>
              <p className={label}>Problem</p>
              <p className="mt-3 text-soft">
                To find the cause of a bug, engineers had to piece together the
                logs, what the user was doing, and the code involved, all by
                hand.
              </p>
            </div>
            <div className={column}>
              <p className={label}>What I built</p>
              <p className="mt-3 text-soft">
                An agent that gathers those three sources, keeps only what is
                relevant, and proposes a fix. It runs on LangGraph with explicit
                state and guardrails, so it can’t repeat a failed step or act
                outside its defined flow.
              </p>
            </div>
            <div className={column}>
              <p className={label}>Result</p>
              <p className="mt-3 text-soft">
                Engineers get a suggested fix tied to the actual error trace,
                instead of reading through raw logs. It runs in production as an
                internal tool.
              </p>
            </div>
          </div>
          <Tags
            items={["LangGraph", "LLM agents", "Guardrails", "Debugging"]}
          />
          <p className="mt-5 font-mono text-[0.75rem] tracking-[0.08em] text-mute uppercase">
            Internal tool · code is private
          </p>
        </div>
      </Entry>

      <Entry
        id="clinic-sync"
        n="02"
        kind="Production"
        where="Neurality Health"
        when="2025 — now"
      >
        <div data-reveal className="lg:col-span-9">
          <h3 className="font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.92] font-medium tracking-[-0.03em]">
            Clinic Sync Service
          </h3>
          <p className="mt-5 max-w-2xl font-display text-2xl leading-snug tracking-[-0.02em]">
            Keeps clinics’ existing software in sync with our cloud platform, in
            real time.
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-lg leading-snug text-soft">
                Clinics run practice-management software that stores
                appointments in a local database. The third-party tool we used
                to sync that data was being discontinued, so I built a
                replacement.
              </p>
              <p className="mt-4 text-lg leading-snug text-soft">
                It reads the local database and sends changes to the cloud as
                they happen. I also reverse-engineered the old software’s
                workflows so appointments can be created, moved, updated and
                cancelled automatically.
              </p>
            </div>
            <dl className="border-t border-ink lg:col-span-7">
              {clinicSpec.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 border-b border-line py-3 motion-safe:transition-[background-color,padding] motion-safe:duration-200 hover:bg-raised sm:grid-cols-[7.5rem_1fr] sm:gap-4 sm:hover:pl-2"
                >
                  <dt className="font-mono text-[0.75rem] tracking-[0.14em] text-mute uppercase sm:pt-1">
                    {row.label}
                  </dt>
                  <dd className="text-soft">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Tags
            items={["Windows service", "ODBC", "REST APIs", "Django", "Python"]}
          />
        </div>
      </Entry>

      <Entry id="dpdp-desk" n="03" kind="Personal" when="2026">
        <div data-reveal className="lg:col-span-9">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.92] font-medium tracking-[-0.03em]">
                DPDP Research Desk
              </h3>
              <p className="mt-5 font-display text-2xl leading-snug tracking-[-0.02em]">
                A research workspace on India’s new data protection law.
              </p>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              <p className="text-lg leading-snug text-soft">
                Organises research on the Digital Personal Data Protection
                (DPDP) Act: the market, competitors, what the law requires, and
                the open questions. Notes can be edited in the browser, a
                command palette makes it fast to move around, and evidence is
                kept separate from claims.
              </p>
              <p className="mt-3 text-soft">
                A research tool, not legal advice.
              </p>
              <Tags items={["Web app", "Research", "Privacy law"]} />
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                <OutLink href="https://dpdp-research.vercel.app">
                  Live site
                </OutLink>
                <OutLink href="https://github.com/UnmuktShukla/DPDP-research">
                  Source code
                </OutLink>
              </p>
            </div>
          </div>
        </div>
      </Entry>

      <Entry id="school-site" n="04" kind="Client" when="2026">
        <div data-reveal className="grid gap-8 lg:col-span-9 lg:grid-cols-12">
          <div className="flex min-h-72 flex-col justify-between bg-accent p-6 text-accent-ink shadow-[0_0_0_var(--ink)] motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--ink)] sm:p-8 lg:col-span-5">
            <p className="font-mono text-[0.75rem] tracking-[0.18em] uppercase">
              School website
            </p>
            <p className="font-display text-[clamp(2.6rem,4vw,3.6rem)] leading-[0.88] font-medium tracking-[-0.03em]">
              RPS
              <br />
              Bal Sainik
              <br />
              Vidyalaya
            </p>
            <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase">
              Design + development
            </p>
          </div>
          <div className="lg:col-span-7">
            <h3 className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-[0.98] tracking-[-0.03em]">
              Website for a CBSE sainik school
            </h3>
            <p className="mt-4 text-lg leading-snug text-soft">
              I designed and built the school’s public website, covering the
              prospectus, admissions, campus life and the school’s values. It
              has its own visual identity, set in Bodoni, instead of a template.
            </p>
            <p className="mt-4 text-lg leading-snug text-soft">
              Having grown up in an Army family, I knew the audience well.
            </p>
            <Tags items={["Next.js", "Web design", "Typography"]} />
            <p className="mt-5">
              <OutLink href="https://github.com/UnmuktShukla/rpsbsv">
                Source code
              </OutLink>
            </p>
          </div>
        </div>
      </Entry>

      <Entry id="spiderpet" n="05" kind="Personal" when="2026">
        <div data-reveal className="lg:col-span-9">
          <h3 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-[-0.03em]">
            SpiderPet
          </h3>
          <p className="mt-4 max-w-2xl font-display text-2xl leading-snug tracking-[-0.02em]">
            An animated desktop pet, built with Electron.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-snug text-soft">
            A spider that lives on your desktop. It follows your cursor, hangs
            from the top of the screen, falls with gravity and can be dragged
            around. I also wrote a small tool that removes the sprite sheet’s
            fake transparent background and generates the animation frame map
            automatically. Try a version of it below.
          </p>
          <SpiderPlayground />
          <Tags items={["Electron", "Animation", "Sprite tooling"]} />
          <p className="mt-5">
            <OutLink href="https://github.com/UnmuktShukla/spiderman">
              Source code
            </OutLink>
          </p>
        </div>
      </Entry>

      <div id="in-progress" className="mt-20 scroll-mt-24">
        <Rule />
        <div className="grid grid-cols-1 gap-6 pt-8 lg:grid-cols-12 lg:gap-8">
          <p className="font-mono text-[0.8125rem] tracking-[0.16em] text-mute uppercase lg:col-span-3">
            In progress
          </p>
          <div data-reveal className="grid gap-8 md:grid-cols-2 lg:col-span-9">
            <div>
              <h3 className="font-display text-2xl tracking-[-0.03em]">
                AI Engineering Radar
              </h3>
              <p className="mt-2 text-soft">
                A personal dashboard that collects AI and engineering news
                feeds. Only the ingestion process goes out to the internet; the
                API serves stored data. Still being built.
              </p>
              <p className="mt-3">
                <OutLink href="https://github.com/UnmuktShukla/AI-Blog">
                  Source code
                </OutLink>
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl tracking-[-0.03em]">
                Ticketing System
              </h3>
              <p className="mt-2 text-soft">
                A support-ticket backend with login, ticket management,
                background analysis jobs and caching. A learning project to go
                deep on backend fundamentals.
              </p>
              <Tags items={["FastAPI", "PostgreSQL", "Redis", "Workers"]} />
              <p className="mt-3">
                <OutLink href="https://github.com/UnmuktShukla/TicketingSystem">
                  Source code
                </OutLink>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
