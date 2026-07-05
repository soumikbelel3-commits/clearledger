import { Hero } from "@/components/home/hero";
import { DashboardPreview } from "@/components/home/dashboard-preview";
import { Features } from "@/components/home/features";
import { SocialProof } from "@/components/home/social-proof";
import { CtaBanner } from "@/components/home/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DashboardPreview />
      <Features />
      <SocialProof />
      <CtaBanner />
    </>
  );
}
