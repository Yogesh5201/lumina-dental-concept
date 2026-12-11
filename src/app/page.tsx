import { Hero } from "@/components/home/hero";
import { TrustSection } from "@/components/home/trust";
import { BeforeAfterSlider } from "@/components/home/before-after-slider";
import { TreatmentsExplorer } from "@/components/home/treatments-explorer";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustSection />
      <BeforeAfterSlider />
      <TreatmentsExplorer />
    </>
  );
}
