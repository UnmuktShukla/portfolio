import { About } from "@/components/about";
import { Close } from "@/components/close";
import { Disciplines } from "@/components/disciplines";
import { Hero } from "@/components/hero";
import { DesignDrawer } from "@/components/design-drawer";
import { DesignFiles } from "@/components/design-files";
import { Record } from "@/components/record";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { Ticker } from "@/components/ticker";
import { Work } from "@/components/work";

export default function Page() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <Hero />
        <Ticker />
        <Work />
        <Record />
        <About />
        <Disciplines />
      </main>
      <Close />
      <DesignDrawer>
        <DesignFiles />
      </DesignDrawer>
      <Reveal />
    </>
  );
}
