import { certifications, profile } from "@/lib/content";
import type { CSSProperties } from "react";
import { Rule, SectionHeading } from "@/components/marks";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Currently", value: profile.role },
  { label: "Education", value: "B.Tech CSE (AI & ML), VIT Chennai" },
  { label: "Certifications", value: certifications.join(" · ") },
] as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <SectionHeading id="about-title" index="Who I am" title="About" />
      <div className="mt-10">
        <Rule />
        <div className="grid grid-cols-1 gap-10 pt-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <p className="font-mono text-[0.8125rem] tracking-[0.14em] text-mute uppercase">
              {profile.title}
            </p>
          </div>
          <div data-reveal className="max-w-xl lg:col-span-5">
            <p className="font-display text-[1.65rem] leading-[1.2] tracking-[-0.02em]">
              I’m a software engineer who enjoys turning a working demo into
              something reliable that people use every day.
            </p>
            <p className="mt-5 text-lg leading-snug text-soft">
              I studied Computer Science, specialising in AI and Machine
              Learning, at VIT Chennai. Alongside engineering I’ve done design
              work, as a UI/UX designer at an XR studio and as design head of my
              college photography club. I also interned at DRDO in networking
              and cybersecurity.
            </p>
            <p className="mt-5 text-lg leading-snug text-soft">
              Today I build AI and backend systems, and I care just as much
              about the interface on top. I grew up in an Army family, which
              taught me to own a problem and see it through, including the
              unglamorous parts.
            </p>
          </div>
          <dl
            data-reveal
            style={{ "--d": "120ms" } as CSSProperties}
            className="border-t border-ink lg:col-span-4 lg:border-t-0 lg:border-l lg:border-ink lg:pl-8"
          >
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-line py-4 motion-safe:transition-transform motion-safe:duration-200 hover:translate-x-1"
              >
                <dt className="font-mono text-[0.75rem] tracking-[0.16em] text-mute uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display text-2xl leading-tight tracking-[-0.03em]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
