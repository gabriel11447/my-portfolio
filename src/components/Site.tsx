import Career from "@/components/Career";
import Contact from "@/components/Contact";
import Dispatch from "@/components/Dispatch";
import Hero from "@/components/Hero";
import Island from "@/components/Island";
import Islands from "@/components/Islands";
import PadWork from "@/components/PadWork";
import Projects from "@/components/Projects";
import Reach from "@/components/Reach";
import RestOffscreen from "@/components/RestOffscreen";
import Ride from "@/components/Ride";
import Seam from "@/components/Seam";
import Shipped from "@/components/Shipped";
import SkipLinks from "@/components/SkipLinks";
import { LanguageProvider, type Lang } from "@/i18n";

/** The whole page, which opens in `lang`. */
export default function Site({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider start={lang}>
      <SkipLinks />
      <Island />
      <RestOffscreen />

      <Hero />

      <main>
        <Seam kind="skyline" />
        <Ride />
        <Seam kind="delivery" />
        <Shipped />
        <Seam kind="globe" />
        <Reach />
        <Seam kind="folds" />
        <Dispatch />
        <Seam kind="foldaway" />
        <Career />
        <Seam kind="turnoff" />
        <Projects />
        <Seam kind="ropes" />
        <PadWork />
        <Seam kind="waves" />
        <Islands />
      </main>

      <Seam kind="ferry" />
      <Contact />
    </LanguageProvider>
  );
}
