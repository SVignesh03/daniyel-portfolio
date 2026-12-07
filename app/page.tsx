import { CtaFooter } from "@/components/CtaFooter";
import { Hero } from "@/components/Hero";
import { MethodologyStrip } from "@/components/MethodologyStrip";
import { PortfolioShell } from "@/components/PortfolioShell";

export default function Home() {
  return (
    <PortfolioShell
      hero={<Hero />}
      methodology={<MethodologyStrip />}
      footer={<CtaFooter />}
    />
  );
}
